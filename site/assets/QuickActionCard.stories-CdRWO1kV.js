import{j as r}from"./iframe-tkSE8R2S.js";/* empty css                      */import{Q as y}from"./QuickActionCard-DUFr2xUO.js";import{Q as w}from"./QuickActionFolder-DOjoMBJG.js";import{F as f}from"./flask-conical-CONaAtcf.js";import{P as b}from"./plus-DtrNW5tb.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./GradientIcon-DOkRaa1D.js";import"./StatusIndicator-CVwgpalj.js";import"./chevron-down-Clp7ViV2.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./chevron-right-BJG14C-a.js";import"./chunk-WWGJGFF6-BNr5xBxy.js";const{expect:t,fn:k,userEvent:i,within:o}=__STORYBOOK_MODULE_TEST__,O={title:"Components/Triggers/Quick Action Card",component:y,tags:["autodocs"],args:{title:"Create recipe",description:"Start a new formulation",icon:f,appearance:"feature",onClick:k(),disabled:!1,showChevron:!0},argTypes:{appearance:{control:"inline-radio",options:["feature","compact","tile","launcher"]},iconGradient:{if:{arg:"appearance",eq:"launcher"},control:"select",options:["sky","mint","amber","teal"]},icon:{control:!1},onClick:{control:!1},href:{control:!1},statusVariant:{control:"select",options:["default","success","warning","info","gradient"]}},parameters:{docs:{description:{component:["Use appearance=tile in the Start new dialog and appearance=compact for compact Home actions. The shared tile pairs --group-trigger-color-fill-secondary-neutral with --group-trigger-color-text-reading-neutral for the icon. Sidebar hover colours stay with navigation rows.","The orange, lavender and AI launchers use neutral surfaces. Set iconGradient to sky, mint, amber or teal to highlight the launcher icon. Omit it to preserve the tone’s original icon treatment. QuickActionFolder accepts the same option on each action. Set elevated on the folder to stack the icon, title and description along the left edge of each card. These cards have 1rem corners, a 10% radial tint at the top right and soft shadows. Closed actions lift 2px on hover or keyboard focus unless reduced motion is enabled. The open action stays attached to its panel. The gradient stays visible on hover and while expanded in both themes. Inside QuickActionFolder, light-mode cards rest on white. Opening a launcher gives the connected card and panel a stronger shadow along their outside edges. In dark mode the resting launchers are darker than the open panel. The host controls selection and drafts. Keyboard focus stays visible.",`### API and state
The original feature API/default is preserved: title, description, icon, gradient, href, onClick, disabled, statusBadge/statusVariant, showChevron and className. Enabled href renders a router Link; enabled onClick renders a native button; a feature without action renders a noninteractive div. Compact/tile are native buttons, even while disabled; the host still owns permissions, feature flags and route/action callbacks. The Home coming-soon status is disabled, trailing, gradient and faded. A status badge replaces the compact/tile chevron. Native keyboard activation and disabled suppression are verified. Do not place nested controls in this whole-card trigger.`,`### Integration
StartNewModal keeps close-before-requestAnimationFrame navigation/reset actions and conditional creation permissions. HomeQuickActions keeps immediate navigation and creation permissions. These product-specific compositions use established button, icon and status primitives; there is no new backend or library-level interaction capability. No API requests are made by this card.`].join(`

`)}}}},s={},c={render:({onClick:e})=>r.jsx(w,{elevated:!0,actions:[{icon:b,iconGradient:"sky",title:"Start new project",description:"Start with an idea, a brief or an opportunity.",tone:"orange",expanded:!1,controls:"raised-project",onClick:e}],children:r.jsx("div",{id:"raised-project"})}),play:async({canvasElement:e,args:n})=>{const a=o(e).getByRole("button");await t(a.parentElement).toHaveAttribute("data-elevated","true"),await i.hover(a),a.focus(),await i.keyboard("{Enter}"),await t(n.onClick).toHaveBeenCalledTimes(1)}},l={args:{appearance:"launcher",tone:"orange",iconGradient:"sky",icon:b,title:"Start new project",description:"Start with an idea, a brief or an opportunity.",showChevron:!1},play:async({canvasElement:e})=>{const n=o(e).getByRole("button");await t(n.querySelector("[data-icon-gradient]")).toHaveAttribute("data-icon-gradient","sky")}},d={args:{appearance:"compact"},play:async({canvasElement:e,args:n})=>{const a=o(e).getByRole("button",{name:/Create recipe/});await i.click(a),await t(n.onClick).toHaveBeenCalledTimes(1)}},p={args:{appearance:"tile"},parameters:{docs:{description:{story:"The Start new dialog supplies its own permissions and callbacks. The card owns the secondary icon frame and its matching ink across both themes, including on hover."}}},play:async({canvasElement:e,args:n})=>{const a=o(e).getByRole("button",{name:/Create recipe/}),v=a.querySelector(".pf-quick-action-card-icon-frame");await t(v).toHaveClass("pf-quick-action-card-frame-tile"),await t(v).not.toHaveAttribute("data-icon-gradient"),await t(v?.querySelector("svg")).toHaveAttribute("aria-hidden","true"),await i.hover(a),a.focus(),await i.keyboard("{Enter}"),await t(n.onClick).toHaveBeenCalledTimes(1)}},u={args:{appearance:"compact",title:"Batch import",disabled:!0,statusBadge:"Coming soon",statusVariant:"gradient"},play:async({canvasElement:e,args:n})=>{const a=o(e).getByRole("button",{name:/Batch import/});await t(a).toBeDisabled(),await i.click(a),await t(n.onClick).not.toHaveBeenCalled()}},m={args:{disabled:!0},play:async({canvasElement:e})=>{await t(o(e).queryByRole("button")).not.toBeInTheDocument(),await t(e.querySelector('[aria-disabled="true"]')).toBeInTheDocument()}},h={args:{href:"/recipes",onClick:void 0},play:async({canvasElement:e})=>{await t(o(e).getByRole("link",{name:/Create recipe/})).toHaveAttribute("href","/recipes")}},g={render:e=>r.jsxs("div",{className:"pf-story-stack",children:[r.jsxs("ol",{children:[r.jsx("li",{children:"One whole-card native action; routing and permissions belong to the host."}),r.jsx("li",{children:"Elevated launchers stack the title and description below the icon. All three align left, including on narrow screens. Standard launchers keep the icon after the copy."}),r.jsx("li",{children:"Title and optional description keep each supported density."}),r.jsx("li",{children:"Trailing chevron or status shows availability."})]}),r.jsx(y,{...e})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: ({
    onClick
  }) => <QuickActionFolder elevated actions={[{
    icon: Plus,
    iconGradient: "sky",
    title: "Start new project",
    description: "Start with an idea, a brief or an opportunity.",
    tone: "orange",
    expanded: false,
    controls: "raised-project",
    onClick
  }]}>
      <div id="raised-project" />
    </QuickActionFolder>,
  play: async ({
    canvasElement,
    args
  }) => {
    const trigger = within(canvasElement).getByRole("button");
    await expect(trigger.parentElement).toHaveAttribute("data-elevated", "true");
    await userEvent.hover(trigger);
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "tile"
  },
  parameters: {
    docs: {
      description: {
        story: "The Start new dialog supplies its own permissions and callbacks. The card owns the secondary icon frame and its matching ink across both themes, including on hover."
      }
    }
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const button = within(canvasElement).getByRole("button", {
      name: /Create recipe/
    });
    const frame = button.querySelector(".pf-quick-action-card-icon-frame");
    await expect(frame).toHaveClass("pf-quick-action-card-frame-tile");
    await expect(frame).not.toHaveAttribute("data-icon-gradient");
    await expect(frame?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await userEvent.hover(button);
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument();
    await expect(canvasElement.querySelector('[aria-disabled="true"]')).toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>
          One whole-card native action; routing and permissions belong to the
          host.
        </li>
        <li>
          Elevated launchers stack the title and description below the icon. All
          three align left, including on narrow screens. Standard launchers keep
          the icon after the copy.
        </li>
        <li>Title and optional description keep each supported density.</li>
        <li>Trailing chevron or status shows availability.</li>
      </ol>
      <QuickActionCard {...args} />
    </div>
}`,...g.parameters?.docs?.source}}};const P=["Playground","RaisedLauncher","GradientLauncher","Compact","Tile","ComingSoon","DisabledFeature","Link","Anatomy"];export{g as Anatomy,u as ComingSoon,d as Compact,m as DisabledFeature,l as GradientLauncher,h as Link,s as Playground,c as RaisedLauncher,p as Tile,P as __namedExportsOrder,O as default};
