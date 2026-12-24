import{j as e,r as p}from"./iframe-5QSDXv4I.js";import{B as n}from"./button-BnME7Cc6.js";import{F as W}from"./floating-button-BscMJohE.js";/* empty css                       */import{C as D}from"./chevron-down-B0eP41hu.js";import{T as U}from"./text-DeDamuN0.js";import{A as K}from"./arrow-up-right-CQ3dN1-G.js";import{C as _}from"./chevron-right-DJhrJfM2.js";import{C as $}from"./check-CSsNGx78.js";import{P as T}from"./pencil-CXhuYj8R.js";import{A as Y}from"./arrow-left-ZZNhME7E.js";import{P as i}from"./plus-BDcBtKNv.js";import{F as J}from"./file-text-DVg2J7YB.js";import{I as Q}from"./icon-LVQt1coW.js";import{C as Z}from"./circle-stop-IAmipxV_.js";import{T as M}from"./trash-2-BpL0WgtL.js";import{X as ee}from"./x-C-lyNFQo.js";import{S as te}from"./sparkle-Ciod6anW.js";import{M as ne}from"./message-square-CQvbnDde.js";import{S as ae,a as se,b as oe,c as re,d as ie}from"./select-BdoTVIvt.js";import"./preload-helper-PPVm8Dsz.js";import"./loader-circle-CfBNPL6t.js";import"./createLucideIcon-B0LATc6u.js";import"./sparkles-B7iDb17U.js";import"./indicator-B54VBbMw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BoYf5TLQ.js";import"./useButton-DGuC7t7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./useRenderElement-BSKaawJZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./tooltip-CsA5w89m.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CzNRARRS.js";import"./ReactStore-CG0Y7ktm.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C0VYfhX_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BqwbDGdv.js";import"./with-selector-C2UiKt2V.js";import"./FloatingRootStore-CzTdHmu1.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./useAnimationFrame-S99RLuN1.js";import"./useOnMount-BnGMAJpP.js";import"./useTimeout-DX0UUkDV.js";import"./useTransitionStatus-BCFY-7cj.js";import"./store-Df40xXOE.js";import"./useValueAsRef-BqOXz-Sd.js";import"./useBaseUiId-CneiHNAg.js";import"./safePolygon-DFt0-jeU.js";import"./useFocus-Cx3IuI7G.js";import"./usePopupHandleStore-BWFh4yVz.js";import"./FloatingPortalLite-DjvnnKzY.js";import"./usePositioner-Clise7ZY.js";import"./DirectionContext-D9IJpZG1.js";import"./useRender-K7g8eDsE.js";/* empty css                    */import"./SelectSeparator-zi7KGG5f.js";import"./ListboxSeparator-DXTMVDS9.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-m386SHpM.js";import"./useSetFieldFocused-2FjEcqVL.js";import"./getPseudoElementBounds-ClvYoggI.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-HO2m8Cb4.js";import"./useOpenInteractionType-BDkGZGjB.js";import"./useTypeahead-B55Hxtvb.js";import"./inertValue-2HIy9nI7.js";import"./CompositeList-NhAm6nO8.js";import"./useCompositeListItem-D1GtVZc6.js";import"./useAnchoredPopupScrollLock-DTax4CJX.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BlorhNqh.js";import"./composite-DrRmP47D.js";import"./CSPContext-CWx45GEM.js";const{expect:o,userEvent:l,waitFor:G,within:d}=__STORYBOOK_MODULE_TEST__,q=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],F=["primary","secondary","tertiary","ghost","link"],V=["xsmall","small","medium","regular","large"],X=["xxsmall",...V],qt={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","fullWidth","wrapLabel","align","inset","muted","inlineLink","linkUnderline","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:q},emphasis:{control:"select",options:F},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},wrapLabel:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},linkUnderline:{control:"select",options:["default","interaction"],if:{arg:"emphasis",eq:"link"},description:"For standalone link buttons, interaction underlines the label on hover and keyboard focus. Inline links keep their own styling."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:X},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","rounded","circle"]},iconSize:{control:"select",options:["default","small","medium","large","extra-large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},x={},u={args:{children:"Go to latest",iconOnly:!0,emphasis:"tertiary",size:"regular"},render:({children:t,...a})=>e.jsx(W,{...a,"aria-label":a.iconOnly?String(t):void 0,children:a.iconOnly?e.jsx(D,{"aria-hidden":"true"}):t}),play:async({canvasElement:t})=>{const a=d(t).getByRole("button",{name:"Go to latest"});a.focus(),await o(a).toHaveFocus(),await o(a).toHaveAttribute("data-shape","circle")}},v={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-button-story-grid",children:q.flatMap(t=>F.map(a=>e.jsxs(W,{intent:t,emphasis:a,children:[t," ",a]},t+a)))})},f={args:{emphasis:"link",linkUnderline:"interaction",wrapLabel:!0,size:"small",children:"Oat drink prototype"}},w={render:()=>e.jsxs(U,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(K,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const a=d(t).getByRole("button",{name:"Formulation Guide"});a.focus(),await o(a).toHaveFocus(),await o(a).toHaveAttribute("data-inline-link","true")}},m={parameters:{controls:{disable:!0}},render:function(){const[a,r]=p.useState("Step 1");return e.jsx("div",{className:"pf-button-story-row",children:["Step 1","Step 2"].map(s=>{const c=s===a;return e.jsx(n,{size:"xsmall",emphasis:c?"primary":"ghost","aria-pressed":c,onClick:()=>r(s),children:s},s)})})},play:async({canvasElement:t})=>{const a=d(t),r=a.getByRole("button",{name:"Step 1",pressed:!0}),s=a.getByRole("button",{name:"Step 2",pressed:!1});await o(s).toHaveAttribute("data-size","xsmall"),await o(s).toHaveAttribute("data-emphasis","ghost"),r.focus(),await l.tab(),await o(s).toHaveFocus(),await l.keyboard("{Enter}"),await o(s).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("data-emphasis","primary"),await o(r).toHaveAttribute("aria-pressed","false"),await o(r).toHaveAttribute("data-emphasis","ghost"),await l.tab({shift:!0}),await l.keyboard(" "),await o(r).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("aria-pressed","false")}},B={render:function(){const[a,r]=p.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(n,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(U,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(D,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(_,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":a,onClick:()=>r(!a),children:["Show amount",a&&e.jsx($,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const a=d(t),r=a.getByRole("button",{name:"Sort by amount"});r.focus(),await o(r).toHaveFocus(),await l.tab(),await o(a.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await l.tab(),await l.keyboard(" "),await o(a.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},j={render:function(){const[a,r]=p.useState(!1),s=a?D:_;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":a,onClick:()=>r(!a),children:[e.jsx(s,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const a=d(t).getByRole("button",{name:"Currency & exchange rates"});await o(a).toHaveAttribute("aria-expanded","false"),a.focus(),await l.keyboard("{Enter}"),await o(a).toHaveAttribute("aria-expanded","true"),await l.keyboard(" "),await o(a).toHaveAttribute("aria-expanded","false")}},S={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(T,{"aria-hidden":"true"})})]},t))})},h={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"Back",children:e.jsx(Y,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"secondary",size:"small",children:"Paste list"}),e.jsx(n,{emphasis:"secondary",size:"small",disabled:!0,children:"Paste list"})]})},k={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:q.flatMap(t=>F.map(a=>e.jsx(n,{intent:t,emphasis:a,children:t},`${t}-${a}`)))})},A={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[V.map(t=>e.jsx(n,{size:t,children:t},t)),X.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(i,{})},`icon-${t}`))]})},le=F.filter(t=>t!=="link"),z={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:le.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function ce(){const t=p.useId(),[a,r]=p.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(ae,{items:[{value:"editor",label:"Editor"}],value:a,onValueChange:r,children:[e.jsx(se,{"aria-labelledby":t,children:e.jsx(oe,{placeholder:"Select a role"})}),e.jsx(re,{children:e.jsx(ie,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!a,onClick:()=>r(null),children:[e.jsx(i,{"aria-hidden":"true"}),"Add Role"]})]})}const C={render:()=>e.jsx(ce,{}),play:async({canvasElement:t})=>{const a=d(t),r=a.getByRole("combobox",{name:"Organisation role"}),s=a.getByRole("button",{name:"Add Role"});await o(s).toBeDisabled();const c=getComputedStyle(s).color,P=getComputedStyle(s).borderTopColor,g=s.querySelector("svg");if(!g)throw new Error("Missing Add Role icon");const L=s.getClientRects().length>0;L&&(await o(P).not.toBe(c),await o(getComputedStyle(g).stroke).toBe(c)),await l.click(r),await l.click(await d(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await o(r).toHaveTextContent("Editor"),await o(s).toBeEnabled(),L&&await G(()=>{o(getComputedStyle(s).color).not.toBe(c),o(getComputedStyle(s).borderTopColor).not.toBe(P),o(getComputedStyle(g).stroke).toBe(getComputedStyle(s).color)}),await l.click(s),await o(r).toHaveTextContent("Select a role"),await o(s).toBeDisabled(),L&&await G(()=>{o(getComputedStyle(s).color).toBe(c),o(getComputedStyle(s).borderTopColor).toBe(P),o(getComputedStyle(g).stroke).toBe(c)})}},O={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,size:"xxsmall",shape:"rounded",iconTone:"muted","aria-label":"Rounded column action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",iconOnly:!0,size:"small",shape:"rounded","aria-label":"Rounded page action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(J,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",size:"medium",shape:"circle",iconOnly:!0,iconSize:"extra-large","aria-label":"Stop generation",children:e.jsx(Q,{size:"extra-large",tone:"muted",children:e.jsx(Z,{})})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},E={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},R={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(i,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(T,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(T,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(M,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(T,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(M,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx($,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(ee,{})})]})]})},b={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(te,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(ne,{"aria-hidden":"true"})," Start chat"]})]})},y={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",size:"small",children:[e.jsx(i,{"aria-hidden":"true"})," Create new Set"]}),e.jsxs(n,{intent:"proxy-ai",size:"small",loading:!0,children:[e.jsx(i,{"aria-hidden":"true"})," Generating"]}),e.jsxs(n,{size:"small",children:[e.jsx(i,{"aria-hidden":"true"})," Add"]})]})},N={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{emphasis:"tertiary",dashed:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add ingredient"]}),e.jsxs(n,{emphasis:"tertiary",dashed:!0,disabled:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add category"]})]})},I={render:function(){const[a,r]=p.useState("Ingredients");return e.jsx("nav",{"aria-label":"Form sections",className:"pf-button-story-stack",children:["General","Ingredients","Equipment"].map(s=>e.jsx(n,{emphasis:"ghost",align:"start",fullWidth:!0,"aria-current":s===a?"location":void 0,onClick:()=>r(s),children:s},s))})}},H={args:{wrapLabel:!0,emphasis:"secondary",size:"small",children:"Concept and requirements approved for the first production batch"}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"{}",...x.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Go to latest",
    iconOnly: true,
    emphasis: "tertiary",
    size: "regular"
  },
  render: ({
    children,
    ...args
  }) => <FloatingButton {...args} aria-label={args.iconOnly ? String(children) : undefined}>
      {args.iconOnly ? <ChevronDown aria-hidden="true" /> : children}
    </FloatingButton>,
  play: async ({
    canvasElement
  }) => {
    const latest = within(canvasElement).getByRole("button", {
      name: "Go to latest"
    });
    latest.focus();
    await expect(latest).toHaveFocus();
    await expect(latest).toHaveAttribute("data-shape", "circle");
  }
}`,...u.parameters?.docs?.source},description:{story:"Use over moving content. The host chooses placement. Even ghost and link have an opaque base.",...u.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <FloatingButton key={intent + emphasis} intent={intent} emphasis={emphasis}>
            {intent} {emphasis}
          </FloatingButton>))}
    </div>
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    emphasis: "link",
    linkUnderline: "interaction",
    wrapLabel: true,
    size: "small",
    children: "Oat drink prototype"
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source},description:{story:"The same row id stays focusable when selected. The host supplies the selection.",...m.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...S.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="secondary" size="small" iconOnly aria-label="Back">
        <ArrowLeft aria-hidden="true" />
      </Button>
      <Button emphasis="secondary" size="small">
        Paste list
      </Button>
      <Button emphasis="secondary" size="small" disabled>
        Paste list
      </Button>
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Secondary controls have one boundary. Tab through them to check the separate focus indicator.",...h.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...A.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="ghost" iconOnly size="xxsmall" shape="rounded" iconTone="muted" aria-label="Rounded column action">
        <Plus />
      </Button>
      <Button emphasis="tertiary" iconOnly size="small" shape="rounded" aria-label="Rounded page action">
        <Plus />
      </Button>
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
      <Button emphasis="ghost" size="medium" shape="circle" iconOnly iconSize="extra-large" aria-label="Stop generation">
        <Icon size="extra-large" tone="muted">
          <CircleStop />
        </Icon>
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
}`,...O.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...b.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" size="small">
        <Plus aria-hidden="true" /> Create new Set
      </Button>
      <Button intent="proxy-ai" size="small" loading>
        <Plus aria-hidden="true" /> Generating
      </Button>
      <Button size="small">
        <Plus aria-hidden="true" /> Add
      </Button>
    </div>
}`,...y.parameters?.docs?.source},description:{story:"The translated label survives icon normalization. Ordinary creation still uses Plus.",...y.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="tertiary" dashed>
        <Plus aria-hidden="true" />
        Add ingredient
      </Button>
      <Button emphasis="tertiary" dashed disabled>
        <Plus aria-hidden="true" />
        Add category
      </Button>
    </div>
}`,...N.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Sections() {
    const [active, setActive] = useState("Ingredients");
    return <nav aria-label="Form sections" className="pf-button-story-stack">
        {["General", "Ingredients", "Equipment"].map(label => <Button key={label} emphasis="ghost" align="start" fullWidth aria-current={label === active ? "location" : undefined} onClick={() => setActive(label)}>
            {label}
          </Button>)}
      </nav>;
  }
}`,...I.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    wrapLabel: true,
    emphasis: "secondary",
    size: "small",
    children: "Concept and requirements approved for the first production batch"
  }
}`,...H.parameters?.docs?.source}}};const Mt=["Playground","Floating","FloatingEmphases","LineageTitle","InlineAction","RowIdentifiers","TableActions","MutedDisclosure","EditOnHover","SecondaryControls","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction","ImageSetActions","AddActions","SectionLocation","WrappedOutcomeLabel"];export{N as AddActions,C as AddRole,S as EditOnHover,u as Floating,v as FloatingEmphases,O as IconOptions,y as ImageSetActions,w as InlineAction,f as LineageTitle,E as Links,k as Matrix,j as MutedDisclosure,x as Playground,m as RowIdentifiers,b as SecondaryAIAction,h as SecondaryControls,I as SectionLocation,A as Sizes,z as States,B as TableActions,R as V1Replacements,H as WrappedOutcomeLabel,Mt as __namedExportsOrder,qt as default};
