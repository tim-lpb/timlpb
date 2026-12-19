import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };

/**
 * The link preview card (WhatsApp, LinkedIn, ...): avatar, title and an
 * optional subtitle on white, in the same neutral colors as the site.
 */
export async function renderOgImage({ title, subtitle }: { title: string; subtitle?: string }) {
    const [avatar, geistRegular, geistSemiBold] = await Promise.all([
        readFile(join(process.cwd(), "public/img/avatar.jpeg")),
        readFile(join(process.cwd(), "src/assets/fonts/Geist-Regular.ttf")),
        readFile(join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")),
    ]);
    const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "80px 96px",
                    background: "white",
                    color: "#171717",
                    fontFamily: "Geist",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={avatarSrc} width={120} height={120} style={{ borderRadius: 9999 }} alt="" />
                    <div style={{ fontSize: 36, fontWeight: 600, color: "#a3a3a3" }}>timlpb</div>
                </div>
                <div
                    style={{
                        marginTop: 48,
                        fontSize: 72,
                        fontWeight: 600,
                        lineHeight: 1.15,
                        display: "flex",
                    }}
                >
                    {title}
                </div>
                {subtitle && (
                    <div style={{ marginTop: 24, fontSize: 36, color: "#525252", lineHeight: 1.4, display: "flex" }}>
                        {subtitle}
                    </div>
                )}
            </div>
        ),
        {
            ...ogImageSize,
            fonts: [
                { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
                { name: "Geist", data: geistSemiBold, weight: 600, style: "normal" },
            ],
        }
    );
}
