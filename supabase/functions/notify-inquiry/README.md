# Inquiry Notification Setup

This Edge Function sends an email to `therealveev@gmail.com` whenever Supabase posts an `INSERT` webhook payload for `public.inquiries`.

1. Set the Resend API key as a Supabase Edge Function secret:

   ```sh
   supabase secrets set RESEND_API_KEY=your_resend_api_key
   ```

2. Optional but recommended: set a verified Resend sender address. If omitted, the function uses Resend's onboarding sender.

   ```sh
   supabase secrets set RESEND_FROM_EMAIL="Vivian Achebe <notifications@your-verified-domain.com>"
   ```

3. Deploy the function:

   ```sh
   supabase functions deploy notify-inquiry
   ```

4. In Supabase, create a Database Webhook:
   - Table: `public.inquiries`
   - Events: `INSERT`
   - Type: Supabase Edge Function or HTTP request to the deployed `notify-inquiry` function URL
   - Method: `POST`
   - Payload: default row payload, including `record`

The function expects `record` to contain `full_name`, `work_email`, `organisation_event`, `message`, `source_page`, and `created_at`.
