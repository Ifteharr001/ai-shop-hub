import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { getEmailTemplate } from "./email-templates.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface TrialReminderRequest {
  email: string;
  userName: string;
  reminderType: "7-days" | "3-days" | "1-day" | "expired" | "reactivate";
  platformName?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, userName, reminderType, platformName = "ChatManager" }: TrialReminderRequest = await req.json();

    console.log(`Sending ${reminderType} trial reminder to ${email}`);

    const template = getEmailTemplate(reminderType, userName, platformName);

    const emailResponse = await resend.emails.send({
      from: `${platformName} <onboarding@resend.dev>`,
      to: [email],
      subject: template.subject,
      html: template.html,
    });

    console.log("Trial reminder email sent successfully:", emailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `${reminderType} reminder sent successfully`,
        emailId: emailResponse 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error sending trial reminder:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);
