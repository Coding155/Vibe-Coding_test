
import { defineComponent, h } from 'vue';
import { cn } from '../../lib/utils.ts';

/**
 * Button component for reusable UI actions.
 * Cast to any at the end to satisfy TSX compiler expectations in this environment.
 */
export const Button = defineComponent({
  name: 'Button',
  props: {
    // Changed from 'class' to 'className' to match common JSX patterns and other UI components
    className: String,
    variant: { type: String, default: 'default' },
    size: { type: String, default: 'default' },
    disabled: Boolean,
    onClick: Function as any
  },
  setup(props, { slots }) {
    const variants = {
      default: "bg-emerald-600 text-white hover:bg-emerald-700",
      destructive: "bg-red-600 text-white hover:bg-red-700",
      outline: "border border-slate-200 bg-white hover:bg-slate-50 text-slate-700",
      secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
      ghost: "hover:bg-slate-100 text-slate-600",
      link: "text-emerald-600 underline-offset-4 hover:underline",
    };

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10",
    };

    return () => h('button', {
      disabled: props.disabled,
      onClick: props.onClick,
      class: cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:pointer-events-none disabled:opacity-50",
        variants[props.variant as keyof typeof variants] || variants.default,
        sizes[props.size as keyof typeof sizes] || sizes.default,
        props.className // Updated from props.class
      )
    }, slots.default ? slots.default() : null);
  }
}) as any;
