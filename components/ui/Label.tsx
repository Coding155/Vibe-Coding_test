
import { defineComponent, h } from 'vue';
import { cn } from '../../lib/utils';

export const Label = defineComponent({
  name: 'Label',
  props: {
    className: String,
  },
  setup(props, { slots }) {
    return () => (
      <label
        className={cn(
          "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          props.className
        )}
      >
        {(slots.default?.() as any)}
      </label>
    );
  }
}) as any;
