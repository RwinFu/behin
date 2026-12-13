-- Admin-approved public product photographs. Never used for private RFQ files.
CREATE TABLE media (id uuid PRIMARY KEY, bytes bytea NOT NULL CHECK(octet_length(bytes)<=1048576), created_by uuid REFERENCES admins(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now());
