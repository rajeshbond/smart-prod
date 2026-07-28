"use client";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

export default function DashboardStats({
    rh,
    lh,
}) {

    if (!rh || !lh) return null;

    const totalShift =
        Number(rh.production_count) +
        Number(lh.production_count);

    const totalDay =
        Number(rh.day_production) +
        Number(lh.day_production);

    const avgOEE =
        (
            (Number(rh.oee?.oee ?? 0) +
                Number(lh.oee?.oee ?? 0)) / 2
        ).toFixed(2);

    return (
        <Card className="mb-6 border-0 shadow-lg">

            <CardContent className="grid gap-6 p-6 md:grid-cols-3">

                <div className="text-center">

                    <p className="text-sm text-slate-500">
                        Shift Production
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-blue-600">
                        {totalShift}
                    </h2>

                </div>

                <div className="text-center">

                    <p className="text-sm text-slate-500">
                        Day Production
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-green-600">
                        {totalDay}
                    </h2>

                </div>

                <div className="text-center">

                    <p className="text-sm text-slate-500">
                        Average OEE
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-purple-600">
                        {avgOEE} %
                    </h2>

                </div>

            </CardContent>

        </Card>
    );
}