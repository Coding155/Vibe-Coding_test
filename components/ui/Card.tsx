
import { defineComponent, h } from 'vue';
import { cn } from '../../lib/utils';

export const Card = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <div className={cn("rounded-xl border bg-card text-card-foreground shadow-sm", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </div>
    );
  }
}) as any;

export const CardHeader = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <div className={cn("flex flex-col space-y-1.5 p-6", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </div>
    );
  }
}) as any;

export const CardTitle = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <h3 className={cn("text-2xl font-semibold leading-none tracking-tight", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </h3>
    );
  }
}) as any;

export const CardDescription = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <p className={cn("text-sm text-muted-foreground", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </p>
    );
  }
}) as any;

export const CardContent = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <div className={cn("p-6 pt-0", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </div>
    );
  }
}) as any;

export const CardFooter = defineComponent({
  setup(_, { slots, attrs }) {
    return () => (
      <div className={cn("flex items-center p-6 pt-0", attrs.class as string)}>
        {/* Fix: Cast Vue slot result to any to satisfy TSX compiler */}
        {(slots.default?.() as any)}
      </div>
    );
  }
}) as any;
