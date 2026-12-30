-- Execute SOMENTE em base de teste vazia, apos aplicar schema.sql.
-- Dados ficticios; nenhum segredo real. ROLLBACK ao final.
BEGIN;
DO $test$
DECLARE
    u BIGINT;
    a BIGINT;
    previous_timestamp TIMESTAMPTZ;
    current_timestamp_value TIMESTAMPTZ;
    animal_row animals%ROWTYPE;
BEGIN
    INSERT INTO users(name,email,password_hash,role,updated_at)
    VALUES ('Teste','test@invalid.example','FICTITIOUS_TEST_VALUE_NOT_A_PASSWORD','ADMIN', CURRENT_TIMESTAMP - INTERVAL '1 hour')
    RETURNING id,updated_at INTO u,previous_timestamp;
    IF NOT EXISTS (SELECT 1 FROM users WHERE id=u AND active AND created_at IS NOT NULL) THEN
        RAISE EXCEPTION 'user defaults failed';
    END IF;
    UPDATE users SET name='Updated test' WHERE id=u RETURNING updated_at INTO current_timestamp_value;
    IF current_timestamp_value <= previous_timestamp THEN RAISE EXCEPTION 'users trigger failed'; END IF;
    BEGIN
        INSERT INTO users(name,email,password_hash,role)
        VALUES ('Duplicate','TEST@INVALID.EXAMPLE','FICTITIOUS_TEST_VALUE','ADMIN');
        RAISE EXCEPTION 'case-insensitive unique email failed';
    EXCEPTION WHEN unique_violation THEN NULL;
    END;
    BEGIN
        UPDATE users SET role='VISITOR' WHERE id=u;
        RAISE EXCEPTION 'role validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE users SET name='   ' WHERE id=u;
        RAISE EXCEPTION 'user name validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;

    INSERT INTO animals(name,species,sex,age_months,size,description,image_urls,updated_at)
    VALUES ('Animal ficticio','DOG','FEMALE',12,'SMALL','Test fixture',
            ARRAY['https://example.invalid/cover.jpg','https://example.invalid/second.jpg'],
            CURRENT_TIMESTAMP - INTERVAL '1 hour')
    RETURNING id,updated_at INTO a,previous_timestamp;
    SELECT * INTO animal_row FROM animals WHERE id=a;
    IF animal_row.status <> 'AVAILABLE' OR animal_row.created_at IS NULL
       OR animal_row.neutered IS NOT NULL OR animal_row.vaccinated IS NOT NULL
       OR animal_row.breed IS NOT NULL OR animal_row.special_needs IS NOT NULL
       OR cardinality(animal_row.image_urls) <> 2
       OR animal_row.image_urls[1] <> 'https://example.invalid/cover.jpg' THEN
        RAISE EXCEPTION 'animal defaults, nullable fields or image order failed';
    END IF;
    BEGIN
        UPDATE animals SET age_months=-1 WHERE id=a;
        RAISE EXCEPTION 'age validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET species='INVALID' WHERE id=a;
        RAISE EXCEPTION 'species validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET sex='INVALID' WHERE id=a;
        RAISE EXCEPTION 'sex validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET size='INVALID' WHERE id=a;
        RAISE EXCEPTION 'size validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET image_urls=ARRAY[]::TEXT[] WHERE id=a;
        RAISE EXCEPTION 'empty image array accepted';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET image_urls=ARRAY['https://example.invalid/cover.jpg',NULL]::TEXT[] WHERE id=a;
        RAISE EXCEPTION 'null image URL accepted';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET image_urls=NULL WHERE id=a;
        RAISE EXCEPTION 'null image array accepted';
    EXCEPTION WHEN not_null_violation THEN NULL;
    END;
    BEGIN
        UPDATE animals SET status='INVALID' WHERE id=a;
        RAISE EXCEPTION 'status validation failed';
    EXCEPTION WHEN check_violation THEN NULL;
    END;

    UPDATE animals SET status='PENDING', vaccinated=FALSE, neutered=TRUE WHERE id=a;
    UPDATE animals SET status='ADOPTED' WHERE id=a RETURNING updated_at INTO current_timestamp_value;
    IF current_timestamp_value <= previous_timestamp OR NOT EXISTS (
        SELECT 1 FROM animals WHERE id=a AND status='ADOPTED'
        AND vaccinated IS FALSE AND neutered IS TRUE
    ) THEN RAISE EXCEPTION 'status workflow or animals timestamp failed'; END IF;
    RAISE NOTICE 'PASS: defaults, constraints, unique email, arrays, nullable booleans, status workflow and timestamps';
END;
$test$;
ROLLBACK;
