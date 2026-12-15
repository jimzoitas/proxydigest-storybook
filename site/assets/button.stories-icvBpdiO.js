import{j as e,r as m}from"./iframe-s0aXOyGa.js";import{B as n}from"./button-4TMQ47uu.js";import{T as N}from"./text-DZNTqqhw.js";import{A as M}from"./arrow-up-right-PLFh74f9.js";import{C as T}from"./chevron-down-Diey5L-K.js";import{C as I}from"./chevron-right-CIhjdNvQ.js";import{C as P}from"./check-DsK6ZZhw.js";import{P as A}from"./pencil-B9GGX3AM.js";import{P as l}from"./plus-BdoE-v1f.js";import{F as q}from"./file-text-B3jP5w8x.js";import{T as O}from"./trash-2-DHtWzf6j.js";import{X as W}from"./x-D9W4TENx.js";import{S as _}from"./sparkle-CFyW85O7.js";import{M as $}from"./message-square-DTxpvsus.js";import{S as V,a as U,b as G,c as X,d as K}from"./select-_ZAQfYQs.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-By3dR3mb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Kd4zyDI8.js";import"./useButton-X21k1q-e.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BI5IhxT2.js";import"./createLucideIcon-CNdy6lwZ.js";import"./tooltip-c7ZaqMeW.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-7M7vSnFK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTimeout-CMWV3kfb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./useValueAsRef-xkGhhc4t.js";import"./useBaseUiId-cydhWesF.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./useRender-BGf7BM8w.js";/* empty css                    */import"./icon-CdS8yRwg.js";import"./SelectSeparator-Bk4b5xg-.js";import"./ListboxSeparator-BtxX5jOM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cq0C4lvv.js";import"./useSetFieldFocused-cp78KfDI.js";import"./getPseudoElementBounds-BvQWCWfN.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C0C-CI90.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./useTypeahead-Daa2CaK8.js";import"./inertValue-DGsSJVuq.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./useAnchoredPopupScrollLock-zABrTGnP.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D92puhkf.js";import"./composite-DrRmP47D.js";import"./CSPContext-P3oS7VM-.js";const{expect:s,userEvent:r,waitFor:H,within:d}=__STORYBOOK_MODULE_TEST__,F=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],R=["primary","secondary","tertiary","ghost","link"],D=["xsmall","small","medium","regular","large"],L=["xxsmall",...D],St={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","fullWidth","align","inset","muted","inlineLink","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:F},emphasis:{control:"select",options:R},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:L},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},b={},y={render:()=>e.jsxs(N,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(M,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const a=d(t).getByRole("button",{name:"Formulation Guide"});a.focus(),await s(a).toHaveFocus(),await s(a).toHaveAttribute("data-inline-link","true")}},p={parameters:{controls:{disable:!0}},render:function(){const[a,i]=m.useState("Step 1");return e.jsx("div",{className:"pf-button-story-row",children:["Step 1","Step 2"].map(o=>{const c=o===a;return e.jsx(n,{size:"xsmall",emphasis:c?"primary":"ghost","aria-pressed":c,onClick:()=>i(o),children:o},o)})})},play:async({canvasElement:t})=>{const a=d(t),i=a.getByRole("button",{name:"Step 1",pressed:!0}),o=a.getByRole("button",{name:"Step 2",pressed:!1});await s(o).toHaveAttribute("data-size","xsmall"),await s(o).toHaveAttribute("data-emphasis","ghost"),i.focus(),await r.tab(),await s(o).toHaveFocus(),await r.keyboard("{Enter}"),await s(o).toHaveAttribute("aria-pressed","true"),await s(o).toHaveAttribute("data-emphasis","primary"),await s(i).toHaveAttribute("aria-pressed","false"),await s(i).toHaveAttribute("data-emphasis","ghost"),await r.tab({shift:!0}),await r.keyboard(" "),await s(i).toHaveAttribute("aria-pressed","true"),await s(o).toHaveAttribute("aria-pressed","false")}},x={render:function(){const[a,i]=m.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(n,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(N,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(T,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(I,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":a,onClick:()=>i(!a),children:["Show amount",a&&e.jsx(P,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const a=d(t),i=a.getByRole("button",{name:"Sort by amount"});i.focus(),await s(i).toHaveFocus(),await r.tab(),await s(a.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await r.tab(),await r.keyboard(" "),await s(a.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},g={render:function(){const[a,i]=m.useState(!1),o=a?T:I;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":a,onClick:()=>i(!a),children:[e.jsx(o,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const a=d(t).getByRole("button",{name:"Currency & exchange rates"});await s(a).toHaveAttribute("aria-expanded","false"),a.focus(),await r.keyboard("{Enter}"),await s(a).toHaveAttribute("aria-expanded","true"),await r.keyboard(" "),await s(a).toHaveAttribute("aria-expanded","false")}},v={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(A,{"aria-hidden":"true"})})]},t))})},f={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:F.flatMap(t=>R.map(a=>e.jsx(n,{intent:t,emphasis:a,children:t},`${t}-${a}`)))})},w={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[D.map(t=>e.jsx(n,{size:t,children:t},t)),L.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(l,{})},`icon-${t}`))]})},Y=R.filter(t=>t!=="link"),B={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:Y.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function J(){const t=m.useId(),[a,i]=m.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(V,{items:[{value:"editor",label:"Editor"}],value:a,onValueChange:i,children:[e.jsx(U,{"aria-labelledby":t,children:e.jsx(G,{placeholder:"Select a role"})}),e.jsx(X,{children:e.jsx(K,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!a,onClick:()=>i(null),children:[e.jsx(l,{"aria-hidden":"true"}),"Add Role"]})]})}const j={render:()=>e.jsx(J,{}),play:async({canvasElement:t})=>{const a=d(t),i=a.getByRole("combobox",{name:"Organisation role"}),o=a.getByRole("button",{name:"Add Role"});await s(o).toBeDisabled();const c=getComputedStyle(o).color,z=getComputedStyle(o).borderTopColor,h=o.querySelector("svg");if(!h)throw new Error("Missing Add Role icon");const E=o.getClientRects().length>0;E&&(await s(z).not.toBe(c),await s(getComputedStyle(h).stroke).toBe(c)),await r.click(i),await r.click(await d(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await s(i).toHaveTextContent("Editor"),await s(o).toBeEnabled(),E&&await H(()=>{s(getComputedStyle(o).color).not.toBe(c),s(getComputedStyle(o).borderTopColor).not.toBe(z),s(getComputedStyle(h).stroke).toBe(getComputedStyle(o).color)}),await r.click(o),await s(i).toHaveTextContent("Select a role"),await s(o).toBeDisabled(),E&&await H(()=>{s(getComputedStyle(o).color).toBe(c),s(getComputedStyle(o).borderTopColor).toBe(z),s(getComputedStyle(h).stroke).toBe(c)})}},S={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(l,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(q,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(l,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(l,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(l,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(l,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},k={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},C={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(l,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(l,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(l,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(A,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(A,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(A,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(P,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(W,{})})]})]})},u={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(_,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx($,{"aria-hidden":"true"})," Start chat"]})]})};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Text variant="body-compact" tone="muted">
      Check the suggested quantities before use.{" "}
      <Button intent="action" emphasis="link" inlineLink>
        Formulation Guide
        <ArrowUpRight aria-hidden="true" />
      </Button>
    </Text>,
  play: async ({
    canvasElement
  }) => {
    const guide = within(canvasElement).getByRole("button", {
      name: "Formulation Guide"
    });
    guide.focus();
    await expect(guide).toHaveFocus();
    await expect(guide).toHaveAttribute("data-inline-link", "true");
  }
}`,...y.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RowIdentifiersExample() {
    const [selectedId, setSelectedId] = useState("Step 1");
    return <div className="pf-button-story-row">
        {["Step 1", "Step 2"].map(id => {
        const selected = id === selectedId;
        return <Button key={id} size="xsmall" emphasis={selected ? "primary" : "ghost"} aria-pressed={selected} onClick={() => setSelectedId(id)}>
              {id}
            </Button>;
      })}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", {
      name: "Step 1",
      pressed: true
    });
    const second = canvas.getByRole("button", {
      name: "Step 2",
      pressed: false
    });
    await expect(second).toHaveAttribute("data-size", "xsmall");
    await expect(second).toHaveAttribute("data-emphasis", "ghost");
    first.focus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(second).toHaveAttribute("aria-pressed", "true");
    await expect(second).toHaveAttribute("data-emphasis", "primary");
    await expect(first).toHaveAttribute("aria-pressed", "false");
    await expect(first).toHaveAttribute("data-emphasis", "ghost");
    await userEvent.tab({
      shift: true
    });
    await userEvent.keyboard(" ");
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await expect(second).toHaveAttribute("aria-pressed", "false");
  }
}`,...p.parameters?.docs?.source},description:{story:"The same row id stays focusable when selected. The host supplies the selection.",...p.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function TableActionsExample() {
    const [selected, setSelected] = useState(false);
    return <div className="pf-button-story-stack">
        <Button emphasis="ghost" size="xsmall" fullWidth align="end" muted>
          <Text render={<span />} tone="inherit" weight="semibold">
            Sort by amount
          </Text>
          <ChevronDown aria-hidden="true" />
        </Button>
        <Button emphasis="tertiary" fullWidth align="between" inset="comfortable">
          Choose ingredient
          <ChevronRight aria-hidden="true" />
        </Button>
        <Button emphasis="ghost" size="small" fullWidth align="between" aria-pressed={selected} onClick={() => setSelected(!selected)}>
          Show amount
          {selected && <Check aria-hidden="true" />}
        </Button>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const sort = canvas.getByRole("button", {
      name: "Sort by amount"
    });
    sort.focus();
    await expect(sort).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "Choose ingredient"
    })).toHaveFocus();
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("button", {
      name: "Show amount"
    })).toHaveAttribute("aria-pressed", "true");
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function ExchangeRates() {
    const [open, setOpen] = useState(false);
    const Chevron = open ? ChevronDown : ChevronRight;
    return <Button emphasis="link" inlineLink="muted" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Chevron aria-hidden="true" />
        Currency &amp; exchange rates
      </Button>;
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Currency & exchange rates"
    });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...w.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {stateEmphases.map(emphasis => <div className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis}>Rest</Button>
          <Button emphasis={emphasis} data-preview-state="hover">
            Hover
          </Button>
          <Button emphasis={emphasis} data-preview-state="pressed">
            Pressed
          </Button>
          <Button emphasis={emphasis} disabled>
            Disabled
          </Button>
          <Button emphasis={emphasis} loading>
            Loading
          </Button>
        </div>)}
    </div>
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <AddRoleExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const picker = canvas.getByRole("combobox", {
      name: "Organisation role"
    });
    const button = canvas.getByRole("button", {
      name: "Add Role"
    });
    await expect(button).toBeDisabled();
    const disabledInk = getComputedStyle(button).color;
    const disabledBorder = getComputedStyle(button).borderTopColor;
    const icon = button.querySelector("svg");
    if (!icon) throw new Error("Missing Add Role icon");
    // Portable stories in jsdom exercise the interaction without the CSS cascade.
    const hasLayout = button.getClientRects().length > 0;
    if (hasLayout) {
      await expect(disabledBorder).not.toBe(disabledInk);
      await expect(getComputedStyle(icon).stroke).toBe(disabledInk);
    }
    await userEvent.click(picker);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: "Editor"
    }));
    await expect(picker).toHaveTextContent("Editor");
    await expect(button).toBeEnabled();
    if (hasLayout) {
      await waitFor(() => {
        expect(getComputedStyle(button).color).not.toBe(disabledInk);
        expect(getComputedStyle(button).borderTopColor).not.toBe(disabledBorder);
        expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(button).color);
      });
    }
    await userEvent.click(button);
    await expect(picker).toHaveTextContent("Select a role");
    await expect(button).toBeDisabled();
    if (hasLayout) {
      await waitFor(() => {
        expect(getComputedStyle(button).color).toBe(disabledInk);
        expect(getComputedStyle(button).borderTopColor).toBe(disabledBorder);
        expect(getComputedStyle(icon).stroke).toBe(disabledInk);
      });
    }
  }
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="ghost" iconOnly shape="circle" aria-label="Circle">
        <Plus />
      </Button>
      <Button emphasis="ghost" size="xxsmall" iconOnly iconSize="small" iconTone="muted" aria-label="View ingredient details">
        <FileText aria-hidden="true" />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="medium" aria-label="20px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="large" aria-label="24px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconTone="action" aria-label="Action">
        <Plus />
      </Button>
      <Button emphasis="tertiary" size="small" iconOnly indicator={3} aria-label="Filters, 3 applied">
        <Plus />
      </Button>
      <Button emphasis="tertiary" indicator aria-label="Filters, new">
        Filters
      </Button>
    </div>
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {(["link", "tertiary"] as const).map(emphasis => <span className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false}>
            Docs
          </Button>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false} disabled>
            Docs disabled
          </Button>
        </span>)}
    </div>
}`,...k.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      <div className="pf-button-story-row">
        <span>AddButton soft</span>
        <Button emphasis="secondary" size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>AddButton block md / sm</span>
        <Button size="medium">
          <Plus /> Add
        </Button>
        <Button size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton ghost</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="IconButton ghost">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton soft</span>
        <Button emphasis="secondary" size="small" iconOnly aria-label="IconButton soft">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton danger</span>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="IconButton danger">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>RowActions</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="RowActions edit">
          <Pencil />
        </Button>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="RowActions delete">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>CommitActions save / cancel</span>
        <Button size="xsmall" iconOnly aria-label="CommitActions save">
          <Check />
        </Button>
        <Button intent="destructive" emphasis="secondary" size="xsmall" iconOnly aria-label="CommitActions cancel">
          <X />
        </Button>
      </div>
    </div>
}`,...C.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...u.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...u.parameters?.docs?.description}}};const kt=["Playground","InlineAction","RowIdentifiers","TableActions","MutedDisclosure","EditOnHover","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction"];export{j as AddRole,v as EditOnHover,S as IconOptions,y as InlineAction,k as Links,f as Matrix,g as MutedDisclosure,b as Playground,p as RowIdentifiers,u as SecondaryAIAction,w as Sizes,B as States,x as TableActions,C as V1Replacements,kt as __namedExportsOrder,St as default};
