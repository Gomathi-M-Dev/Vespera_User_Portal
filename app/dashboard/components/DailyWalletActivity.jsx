
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

export default function DailyWalletActivity({ transactions }) {
    const dailyActivity = transactions.reduce((acc, transaction) => {
        const dateKey = new Date(transaction.date).toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata"
        });

        if (!acc[dateKey]) {
            acc[dateKey] = { credits: 0, debits: 0 };
        }

        const amount = Number(transaction.amount) || 0;

        if (transaction.type === "deposit") {
            acc[dateKey].credits += amount;
        } else if (transaction.type === "withdraw") {
            acc[dateKey].debits += amount;
        }

        return acc;
    }, {});

    const data = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));

        const dateKey = date.toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata"
        });

        const day = date.toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "Asia/Kolkata"
        });

        return {
            day,
            credits: dailyActivity[dateKey]?.credits || 0,
            debits: dailyActivity[dateKey]?.debits || 0
        };
    });

    const formatAmount = (value) =>
        `₹${Number(value).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="dashboard-card animate-fade-up bg-white hover:bg-[#FFFBF7] rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#F3E5D9] shadow-sm w-full min-w-0 overflow-hidden">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">

                <div className="min-w-0">
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-[#873B16]">
                        Daily Wallet Activity
                    </h2>

                    <p className="mt-1 text-xs sm:text-sm text-[#A17B66] font-body">
                        Credits and debits over the last 7 days
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-body text-[#8B6B57]">

                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] shrink-0"></span>
                        <span>Credits</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#9A3412] shrink-0"></span>
                        <span>Debits</span>
                    </div>

                </div>
            </div>

            <div className="mt-5 border-t border-[#F3E5D9]"></div>

            <div className="mt-4 h-[220px] xs:h-[240px] sm:h-[280px] lg:h-[300px] w-full min-w-0">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                    debounce={100}
                >
                    <BarChart
                        data={data}
                        margin={{
                            top: 12,
                            right: 4,
                            left: -12,
                            bottom: 0
                        }}
                        barCategoryGap="20%"
                    >

                        <XAxis
                            dataKey="day"
                            interval={0}
                            tick={{
                                fill: "#A17B66",
                                fontSize: 11
                            }}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={8}
                        />

                        <YAxis
                            scale="sqrt"
                            domain={[0, "auto"]}
                            allowDataOverflow={false}
                            axisLine={false}
                            tickLine={false}
                            width={48}
                            tick={{
                                fill: "#A17B66",
                                fontSize: 10
                            }}
                            tickFormatter={(value) =>
                                value >= 100000
                                    ? `${(value / 100000).toFixed(1)}L`
                                    : value >= 1000
                                        ? `${(value / 1000).toFixed(0)}K`
                                        : value
                            }
                        />

                        <Tooltip
                            cursor={{ fill: "#FFF3E8" }}
                            formatter={(value, name) => [
                                formatAmount(value),
                                name === "credits" ? "Credits" : "Debits"
                            ]}
                            contentStyle={{
                                backgroundColor: "#FFFFFF",
                                border: "1px solid #F3E5D9",
                                borderRadius: "12px",
                                color: "#873B16",
                                boxShadow: "0 8px 20px rgba(135,59,22,0.10)",
                                fontSize: "12px"
                            }}
                        />

                        <Bar
                            dataKey="credits"
                            name="credits"
                            fill="#F97316"
                            maxBarSize={32}
                            radius={[6, 6, 0, 0]}
                            animationDuration={1200}
                            animationEasing="ease-out"
                        />

                        <Bar
                            dataKey="debits"
                            name="debits"
                            fill="#9A3412"
                            maxBarSize={32}
                            radius={[6, 6, 0, 0]}
                            animationDuration={1400}
                            animationBegin={200}
                            animationEasing="ease-out"
                        />

                    </BarChart>
                </ResponsiveContainer>

            </div>

        </div>
    );
}
