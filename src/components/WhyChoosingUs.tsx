export default function WhyChoosingUs() {
    const data = [
        {
            heading: "Luxury Facilities",
            desc: "The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.",
        },

        {
            heading: "Affordable Price",
            desc: "You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.",
        },
        {
            heading: "Many Choices",
            desc: "We provide many unique work space choices so that you can choose the workspace to your liking.",
        },
    ];
    return (
        <div className="py-20 flex justify-center why-choose-us">
            <div className="container">
                <h1 className="title !text-4xl">
                    Why
                    <br /> Choosing Us
                </h1>
                <div className="reasons flex flex-col gap-3 lg:flex-row">
                    {data.map((curr, i) => {
                        return (
                            <div className="why-choose-reason">
                                <h3 className="heading  text-xl">
                                    {curr.heading}
                                </h3>
                                <h5 className="desc text-sm">{curr.desc}</h5>
                                <div className="more-info">
                                    <span>More info</span>
                                    <svg
                                        width="39"
                                        height="13"
                                        viewBox="0 0 39 13"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M0.5 6.04307H38M38 6.04307C38 6.04307 33.5119 3.09149 32.6 0.643066M38 6.04307C38 6.04307 34.0324 8.81644 32.6 11.4431"
                                            stroke="#E58411"
                                            style={{
                                                stroke: "#E58411",
                                                strokeOpacity: 1,
                                            }}
                                            strokeLinecap="square"
                                        />
                                    </svg>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
