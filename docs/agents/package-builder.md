# Automatic document recognition and package selection (S34)

Goal: from the uploaded photos, PDFs, lead card and video, recognize which company documents are present, add the ones that are required, pull the company's own templates, de-duplicate, put them in order, and fill them in. Then show one review screen.

Starting rules, all from confirmed facts only:
- New agreement → HIC.
- Financed → Finance Acknowledgement.
- Owner 65+ confirmed → Senior Citizen Acknowledgement.
- Credit card confirmed → CC Authorization. Never auto-fill card data.
- ADF uploaded, or the scope too long → ADF.
- Modification → Change Order.
- Cancellation and arbitration documents as each company requires.

Must be a per-company configurable rule table (Prestige / Target / Goresh). Never mix companies.

Current state:
- `ckChoices` (Admin.html) already recommends options for owner 65+ and financed deals.
- An ADF is auto-added on overflow.
- Recognition of uploaded document types → template retrieval: NOT STARTED.

Test matrix needed: cash / financed / senior / credit card / long scope / change order / duplicates / wrong filenames / conflicting facts × 3 companies.
