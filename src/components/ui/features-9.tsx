'use client'
import { Activity, Map as MapIcon, MessageCircle } from 'lucide-react'
import DottedMap from 'dotted-map'
import { Area, AreaChart, CartesianGrid } from 'recharts'
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function Features() {
    return (
        <section className="px-4 py-16 md:py-32" id="about">
            <div className="mx-auto grid max-w-5xl border md:grid-cols-2 rounded-2xl overflow-hidden bg-card">
                <div>
                    <div className="p-6 sm:p-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <MapIcon className="size-4 text-accent" />
                            Global Reach & Local Expertise
                        </span>

                        <p className="mt-8 text-2xl font-semibold text-foreground">Serving clients across borders with deep local regulatory knowledge.</p>
                    </div>

                    <div aria-hidden className="relative">
                        <div className="absolute inset-0 z-10 m-auto size-fit">
                            <div className="rounded-xl bg-background z-[1] dark:bg-muted relative flex size-fit w-fit items-center gap-2 border border-border/50 px-3 py-1 text-xs font-medium shadow-md">
                                <span className="text-lg">📈</span> Cross-border expansion approved
                            </div>
                        </div>

                        <div className="relative overflow-hidden">
                            <div className="[background-image:radial-gradient(var(--tw-gradient-stops))] z-1 to-background absolute inset-0 from-transparent to-75%"></div>
                            <Map />
                        </div>
                    </div>
                </div>
                <div className="overflow-hidden border-t bg-zinc-50/50 p-6 sm:p-12 md:border-0 md:border-l dark:bg-transparent">
                    <div className="relative z-10">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <MessageCircle className="size-4 text-accent" />
                            Dedicated Advisory Support
                        </span>

                        <p className="my-8 text-2xl font-semibold text-foreground">Direct access to our senior partners and financial advisory team.</p>
                    </div>
                    <div aria-hidden className="flex flex-col gap-8 mt-12">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="flex justify-center items-center size-5 rounded-full border border-border">
                                    <span className="size-3 rounded-full bg-accent"/>
                                </span>
                                <span className="text-muted-foreground text-xs">Today, 09:41 AM</span>
                            </div>
                            <div className="rounded-xl bg-background mt-1.5 w-[80%] border border-border/50 p-3 text-xs text-foreground shadow-sm">
                                Could we review the tax implications of the upcoming corporate restructuring?
                            </div>
                        </div>

                        <div>
                            <div className="rounded-xl mb-1 ml-auto w-[80%] bg-accent p-3 text-xs text-white shadow-sm">
                                Absolutely. I've prepared a detailed impact analysis report and projected cashflows. Let's discuss at 2 PM.
                            </div>
                            <span className="text-muted-foreground block text-right text-xs">Now</span>
                        </div>
                    </div>
                </div>
                <div className="col-span-full border-y border-border/50 p-12 bg-muted/20">
                    <p className="text-center text-4xl font-semibold lg:text-6xl text-foreground">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-success">15+ Years</span> Excellence
                    </p>
                </div>
                <div className="relative col-span-full">
                    <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-12 md:pt-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Activity className="size-4 text-accent" />
                            Financial Health Dashboard
                        </span>

                        <p className="my-8 text-2xl font-semibold text-foreground">
                            Proactive financial monitoring and regular reporting. <span className="text-muted-foreground block mt-2">Stay ahead of compliance requirements.</span>
                        </p>
                    </div>
                    <MonitoringChart />
                </div>
            </div>
        </section>
    )
}

const map = new DottedMap({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const svgOptions = {
    backgroundColor: 'transparent',
    color: '#94a3b8',
    radius: 0.15,
}

const Map = () => {
    const viewBox = `0 0 120 60`
    return (
        <svg viewBox={viewBox} style={{ background: svgOptions.backgroundColor }} className="opacity-40">
            {points.map((point, index) => (
                <circle key={index} cx={point.x} cy={point.y} r={svgOptions.radius} fill={svgOptions.color} />
            ))}
        </svg>
    )
}

const chartConfig = {
    revenue: {
        label: 'Revenue',
        color: '#2563eb', // accent
    },
    growth: {
        label: 'Growth',
        color: '#00C896', // success
    },
} satisfies ChartConfig

const chartData = [
    { month: 'Q1', revenue: 156, growth: 224 },
    { month: 'Q2', revenue: 196, growth: 254 },
    { month: 'Q3', revenue: 226, growth: 312 },
    { month: 'Q4', revenue: 285, growth: 410 },
    { month: 'Q1 Next', revenue: 320, growth: 486 },
    { month: 'Q2 Next', revenue: 400, growth: 600 },
]

const MonitoringChart = () => {
    return (
        <ChartContainer className="h-64 aspect-auto md:h-96 w-full" config={chartConfig}>
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                    left: 0,
                    right: 0,
                }}>
                <defs>
                    <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-revenue)" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="var(--color-revenue)" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="fillGrowth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-growth)" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="var(--color-growth)" stopOpacity={0.05} />
                    </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="4 4" />
                <ChartTooltip active cursor={false} content={<ChartTooltipContent className="bg-background border-border" />} />
                <Area strokeWidth={2} dataKey="growth" type="monotone" fill="url(#fillGrowth)" fillOpacity={1} stroke="var(--color-growth)" stackId="a" />
                <Area strokeWidth={2} dataKey="revenue" type="monotone" fill="url(#fillRevenue)" fillOpacity={1} stroke="var(--color-revenue)" stackId="a" />
            </AreaChart>
        </ChartContainer>
    )
}
