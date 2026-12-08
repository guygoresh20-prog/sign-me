# Sign Me — Sending by text message (SMS)

## For employees

1. Prepare the document as usual and press **Send for signature**.
2. In **Check before sending**, look at **Send via** at the bottom. Each signer has their own choice:
   - **✉ Email**: ticked by default.
   - **💬 Text message (SMS)**: tick it to also text, or untick Email to text only.
3. When Text is ticked:
   - The mobile number is taken from **Customer information → Phone**. Check it and fix it if needed. US numbers are 10 digits; other countries start with **+** and the country code.
   - The message is already written for you: first name, document, company, and the secure link. You can change the wording. The company name and the personal link are always added, and "Reply STOP to opt out" is added at the end.
   - If the message names a different company than the one you are sending as, Sign Me stops and asks you to fix it.
4. Press **Everything is correct — send**. The **Sent** screen shows what really happened: *Email sent*, *Text sent*, *Text delivered*, or the reason it failed.
5. **No SMS account yet, or a text failed?** On the Sent screen tap **💬 Text it from my phone**. Your phone's Messages app opens with the message and link filled in.
6. Sign Me remembers the channels you used last time.

**One link, two channels.** Email and text carry the same personal link. If the customer signs from the text, the email link shows it is signed, and the reverse.

**Documents → History** lists every step: invitation emailed or texted, delivered or failed, link opened, signed, completed.

**Documents → Resend** offers Email, Text, or both. Sending the same thing again within 2 minutes is refused, so a double tap never sends twice.

**Text-only customers:**
- If the document needs a code, they get it by text.
- When everyone has signed, they get a text, and their same link downloads the signed PDF.

## For the owner: turning on automatic texts (one-time)

Sign Me sends texts through **Twilio**. Until this is set up, employees use **Text it from my phone**.

1. Create a Twilio account at twilio.com and add a payment method.
2. Buy one US local number. You can add one number per company later.
3. Complete **A2P 10DLC registration** in the Twilio console. US carriers block business texts from unregistered numbers.
   - With an EIN, choose **Low-Volume Standard**.
   - Register each company that has its own EIN.
   - Use case: account notifications / customer care ("signing requests for contracts the customer requested; customers give their number to our salesperson").
4. In Sign Me go to **Team → Text messages (SMS)**. Paste the **Account SID**, the **Auth token** and the **sending number** yourself, then press **Save**.
   - The token is stored only on the server and is never shown again.
5. Enter your own mobile number and press **Send a test text**.

### Costs (Twilio list prices, December 2026; check before signing up)

| Item | Price |
|---|---|
| Outbound text, US long code | about $0.008 per 160-character segment, plus carrier fees |
| A2P brand registration (Low-Volume Standard) | $4 one time |
| Campaign vetting | $15 one time |
| Campaign monthly fee | about $1.50–$10 per month |
| Phone number rental | monthly, see Twilio's pricing page |

A typical invitation is 2 segments, so roughly 2–3 cents per text including carrier fees.
