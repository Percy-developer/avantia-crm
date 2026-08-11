import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL ?? "noreply@avantiacrm.com";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function sendTaskReminderEmail({
  to,
  taskTitle,
  companyName,
  dueDate,
}: {
  to: string;
  taskTitle: string;
  companyName?: string;
  dueDate: Date;
}) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: `Recordatorio: ${taskTitle}`,
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <div style="background: #6b7a46; width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 24px;">
          <span style="color: white; font-weight: bold; font-size: 18px;">A</span>
        </div>
        <h2 style="font-size: 20px; font-weight: 600; color: #111; margin-bottom: 8px;">
          Recordatorio de tarea
        </h2>
        <p style="color: #666; margin-bottom: 16px;">
          Tienes una tarea pendiente que vence pronto:
        </p>
        <div style="background: #f4f4f5; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
          <p style="font-weight: 600; color: #111; margin: 0 0 4px 0;">${taskTitle}</p>
          ${companyName ? `<p style="color: #666; margin: 0 0 4px 0; font-size: 14px;">${companyName}</p>` : ""}
          <p style="color: #888; margin: 0; font-size: 13px;">
            Vence: ${dueDate.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        <a href="${APP_URL}/tasks" style="display: inline-block; background: #6b7a46; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 500; font-size: 14px;">
          Ver tareas
        </a>
        <p style="color: #999; font-size: 12px; margin-top: 24px;">
          Avantia CRM · <a href="${APP_URL}" style="color: #6b7a46;">avantiacrm.com</a>
        </p>
      </div>
    `,
  });
}

export async function sendWelcomeEmail({
  to,
  name,
  temporaryPassword,
}: {
  to: string;
  name: string;
  temporaryPassword: string;
}) {
  return resend.emails.send({
    from: FROM,
    to,
    subject: "Bienvenido a Avantia CRM",
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; color: #111;">
          Bienvenido a Avantia CRM, ${name}
        </h2>
        <p style="color: #666;">Tu cuenta ha sido creada. Usa las siguientes credenciales para acceder:</p>
        <div style="background: #f4f4f5; border-radius: 12px; padding: 16px; margin: 16px 0; font-family: monospace;">
          <p style="margin: 0 0 4px 0;"><strong>Email:</strong> ${to}</p>
          <p style="margin: 0;"><strong>Contraseña temporal:</strong> ${temporaryPassword}</p>
        </div>
        <a href="${APP_URL}/login" style="display: inline-block; background: #6b7a46; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 500; font-size: 14px;">
          Iniciar sesión
        </a>
        <p style="color: #999; font-size: 12px; margin-top: 24px;">
          Te recomendamos cambiar tu contraseña después de iniciar sesión.
        </p>
      </div>
    `,
  });
}
