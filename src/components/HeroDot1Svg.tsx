export function HeroDot() {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <foreignObject x="-8" y="-8" width="48" height="48">
                <div
                    style={{
                        backdropFilter: "blur(4px)",
                        clipPath: "url(#bgblur_0_1_25_clip_path)",
                        height: "100%",
                        width: "100%",
                    }}
                ></div>
            </foreignObject>
            <g data-figma-bg-blur-radius="8">
                <circle
                    cx="16"
                    cy="16"
                    r="16"
                    fill="white"
                    fill-opacity="0.2"
                    style={{
                        fill: "white",
                        fillOpacity: 0.2,
                    }}
                />
                <circle
                    cx="16"
                    cy="16"
                    r="15.5692"
                    stroke="white"
                    stroke-opacity="0.6"
                    style={{
                        stroke: "white",
                        strokeOpacity: 0.6,
                    }}
                    stroke-width="0.861538"
                />
            </g>
            <circle
                cx="15.9997"
                cy="16"
                r="5.14286"
                transform="rotate(180 15.9997 16)"
                fill="white"
                style={{
                    fill: "white",
                    fillOpacity: 1,
                }}
            />
            <defs>
                <clipPath
                    id="bgblur_0_1_25_clip_path"
                    transform="translate(8 8)"
                >
                    <circle cx="16" cy="16" r="16" />
                </clipPath>
            </defs>
        </svg>
    );
}
