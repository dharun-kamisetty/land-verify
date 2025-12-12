-- Land Registry Table
CREATE TABLE land_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_number VARCHAR(50) UNIQUE NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    district VARCHAR(100) NOT NULL,
    boundaries TEXT,
    is_prohibited BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Litigation Table
CREATE TABLE litigations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    land_id UUID REFERENCES land_registry(id),
    case_number VARCHAR(100) NOT NULL,
    court_name VARCHAR(200) NOT NULL,
    status VARCHAR(50) CHECK (status IN ('Active', 'Closed', 'Stayed')),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Encumbrance Table (Mortgages)
CREATE TABLE encumbrances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    land_id UUID REFERENCES land_registry(id),
    bank_name VARCHAR(200) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    loan_type VARCHAR(50) NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for fast search
CREATE INDEX idx_survey_number ON land_registry(survey_number);
