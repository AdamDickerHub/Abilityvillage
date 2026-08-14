import { TRPCError } from "@trpc/server";
import { protectedProcedure, router } from "../_core/trpc";
import { getConditionMonitorSnapshot, runConditionDirectoryMonitor } from "../conditionDirectoryMonitor";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

export const conditionMonitorRouter = router({
  snapshot: adminProcedure.query(() => getConditionMonitorSnapshot()),
  runNow: adminProcedure.mutation(() => runConditionDirectoryMonitor("manual")),
});
