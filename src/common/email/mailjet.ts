import Mailjet from "node-mailjet";
import { env } from "../config/env";

 interface IMailjetConfig {
    apiKey: string;
    apiSecret: string;
    fromEmail: string;
    fromName: string;
}

export class MailjetProvider {
    private client: Mailjet;
    private fromEmail: string;
    private fromName: string;

    constructor(config: IMailjetConfig) {
        this.client = new Mailjet({
            apiKey: config.apiKey,
            apiSecret: config.apiSecret
        });

        this.fromName = config.fromName;
        this.fromEmail = config.fromEmail;
    }

    async sendMail(email: string, subject: string, html: string) {
        return await this.client
            .post("send", { version: "v3.1" })
            .request({
                Messages: [
                    {
                        From: {
                            Email: this.fromEmail,
                            Name: this.fromName
                        },
                        To: [
                            {
                                Email: email,
                                Name: "You"
                            }
                        ],
                        Subject: subject,
                        HTMLPart: html
                    }
                ]
            });
    }
}

const mailjetProvider = new MailjetProvider(env.mailjet);

export default mailjetProvider;
