import{j as n}from"./iframe-BoKmal37.js";/* empty css                      */import{Q as g}from"./QuickActionCard-BMsA8dUt.js";import{F as y}from"./flask-conical-DMkCpg1Q.js";import{P as b}from"./plus-CEr6bYKw.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./GradientIcon-nFeTNWar.js";import"./StatusIndicator-BAYP04Tt.js";import"./chevron-down-7GFgzRFR.js";import"./createLucideIcon-DGnR6i5e.js";import"./chevron-right-BNs7O-oA.js";import"./chunk-WWGJGFF6-Bd-G-f69.js";const{expect:a,fn:v,userEvent:h,within:o}=__STORYBOOK_MODULE_TEST__,q={title:"Components/Triggers/Quick Action Card",component:g,tags:["autodocs"],args:{title:"Create recipe",description:"Start a new formulation",icon:y,appearance:"feature",onClick:v(),disabled:!1,showChevron:!0},argTypes:{appearance:{control:"inline-radio",options:["feature","compact","tile","launcher"]},iconGradient:{if:{arg:"appearance",eq:"launcher"},control:"select",options:["sky","mint","amber","teal"]},icon:{control:!1},onClick:{control:!1},href:{control:!1},statusVariant:{control:"select",options:["default","success","warning","info","gradient"]}},parameters:{docs:{description:{component:["A single quick-action pattern now owns the existing feature card, compact Home action and spacious Start New tile. The source consumers use appearance=compact/tile; their original icon treatment, alignment, typography, muted description, chevron and status placement remain separate supported variants.","The orange, lavender and AI launchers use neutral surfaces. Set iconGradient to sky, mint, amber or teal to highlight the trailing launcher icon. Omit it to preserve the tone’s original icon treatment. QuickActionFolder accepts the same option on each action. The gradient stays visible on hover and while expanded in both themes. Inside QuickActionFolder, light-mode cards rest on white. Opening a launcher gives the connected card and panel a stronger shadow along their outside edges. In dark mode the resting launchers are darker than the open panel. The host controls selection and drafts. Keyboard focus stays visible.",`### API and state
The original feature API/default is preserved: title, description, icon, gradient, href, onClick, disabled, statusBadge/statusVariant, showChevron and className. Enabled href renders a router Link; enabled onClick renders a native button; a feature without action renders a noninteractive div. Compact/tile are native buttons, even while disabled; the host still owns permissions, feature flags and route/action callbacks. The Home coming-soon status is disabled, trailing, gradient and faded. A status badge replaces the compact/tile chevron. Native keyboard activation and disabled suppression are verified. Do not place nested controls in this whole-card trigger.`,`### Integration
StartNewModal keeps close-before-requestAnimationFrame navigation/reset actions and conditional creation permissions. HomeQuickActions keeps immediate navigation and creation permissions. These product-specific compositions use established button, icon and status primitives; there is no new backend or library-level interaction capability. No API requests are made by this card.`].join(`

`)}}}},i={},s={args:{appearance:"launcher",tone:"orange",iconGradient:"sky",icon:b,title:"Start new project",description:"Start with an idea, a brief or an opportunity.",showChevron:!1},play:async({canvasElement:e})=>{const t=o(e).getByRole("button");await a(t.querySelector("[data-icon-gradient]")).toHaveAttribute("data-icon-gradient","sky")}},c={args:{appearance:"compact"},play:async({canvasElement:e,args:t})=>{const r=o(e).getByRole("button",{name:/Create recipe/});await h.click(r),await a(t.onClick).toHaveBeenCalledTimes(1)}},l={args:{appearance:"tile"},play:async({canvasElement:e,args:t})=>{o(e).getByRole("button",{name:/Create recipe/}).focus(),await h.keyboard("{Enter}"),await a(t.onClick).toHaveBeenCalledTimes(1)}},p={args:{appearance:"compact",title:"Batch import",disabled:!0,statusBadge:"Coming soon",statusVariant:"gradient"},play:async({canvasElement:e,args:t})=>{const r=o(e).getByRole("button",{name:/Batch import/});await a(r).toBeDisabled(),await h.click(r),await a(t.onClick).not.toHaveBeenCalled()}},d={args:{disabled:!0},play:async({canvasElement:e})=>{await a(o(e).queryByRole("button")).not.toBeInTheDocument(),await a(e.querySelector('[aria-disabled="true"]')).toBeInTheDocument()}},u={args:{href:"/recipes",onClick:void 0},play:async({canvasElement:e})=>{await a(o(e).getByRole("link",{name:/Create recipe/})).toHaveAttribute("href","/recipes")}},m={render:e=>n.jsxs("div",{className:"pf-story-stack",children:[n.jsxs("ol",{children:[n.jsx("li",{children:"One whole-card native action; routing and permissions belong to the host."}),n.jsx("li",{children:"Feature, compact and tile cards lead with an icon. Launchers place the icon after the copy and support an optional gradient."}),n.jsx("li",{children:"Title and optional description keep each supported density."}),n.jsx("li",{children:"Trailing chevron or status shows availability."})]}),n.jsx(g,{...e})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "launcher",
    tone: "orange",
    iconGradient: "sky",
    icon: Plus,
    title: "Start new project",
    description: "Start with an idea, a brief or an opportunity.",
    showChevron: false
  },
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button.querySelector("[data-icon-gradient]")).toHaveAttribute("data-icon-gradient", "sky");
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "compact"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: /Create recipe/
    });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "tile"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: /Create recipe/
    });
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "compact",
    title: "Batch import",
    disabled: true,
    statusBadge: "Coming soon",
    statusVariant: "gradient"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: /Batch import/
    });
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument();
    await expect(canvasElement.querySelector('[aria-disabled="true"]')).toBeInTheDocument();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    href: "/recipes",
    onClick: undefined
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("link", {
      name: /Create recipe/
    })).toHaveAttribute("href", "/recipes");
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>
          One whole-card native action; routing and permissions belong to the
          host.
        </li>
        <li>
          Feature, compact and tile cards lead with an icon. Launchers place the
          icon after the copy and support an optional gradient.
        </li>
        <li>Title and optional description keep each supported density.</li>
        <li>Trailing chevron or status shows availability.</li>
      </ol>
      <QuickActionCard {...args} />
    </div>
}`,...m.parameters?.docs?.source}}};const D=["Playground","GradientLauncher","Compact","Tile","ComingSoon","DisabledFeature","Link","Anatomy"];export{m as Anatomy,p as ComingSoon,c as Compact,d as DisabledFeature,s as GradientLauncher,u as Link,i as Playground,l as Tile,D as __namedExportsOrder,q as default};
