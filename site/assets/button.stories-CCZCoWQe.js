import{j as e,r as d}from"./iframe-CXnYhzz-.js";import{B as n}from"./button-DIU3OgRF.js";import{T as F}from"./text-BcVmTsjg.js";import{A as $}from"./arrow-up-right-JbLZ32-X.js";import{C as D}from"./chevron-down-DZ1QHSZa.js";import{C as q}from"./chevron-right-rYT7hZw7.js";import{C as M}from"./check-C49iJ12K.js";import{P as N}from"./pencil-BJpZJJ2A.js";import{A as G}from"./arrow-left-CavsxF8h.js";import{P as i}from"./plus-Cg-VebMT.js";import{F as V}from"./file-text-s9G2dzDE.js";import{T as P}from"./trash-2-C9WKbetq.js";import{X}from"./x-BhNt1yox.js";import{S as K}from"./sparkle-DjJ6r4Ml.js";import{M as Y}from"./message-square-C7ON5yRT.js";import{S as J,a as Q,b as Z,c as ee,d as te}from"./select-BbcXgx5-.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-D01s3pMr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BPKTD9U8.js";import"./useButton-BkTd7prG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./useRenderElement-Dr5eVdm1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CszkR77U.js";import"./createLucideIcon-DlduBTWi.js";import"./tooltip-BGb-J5E5.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeAuPcXp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./useValueAsRef-CTPp68Ji.js";import"./useBaseUiId-CwdNTltm.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";import"./useRender-C2galfSA.js";/* empty css                    */import"./icon-CtB41qLd.js";import"./SelectSeparator-uHQbZuTb.js";import"./ListboxSeparator-VStC1kxk.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DjtWN8Nt.js";import"./useSetFieldFocused-DJKg8fH-.js";import"./getPseudoElementBounds-DahvqH87.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cx0bcIEQ.js";import"./useOpenInteractionType-srpQxkY6.js";import"./useTypeahead-Dfw3F2ei.js";import"./inertValue-y9d9UcLJ.js";import"./CompositeList-D6Pga0ls.js";import"./useCompositeListItem-BZWEvmZg.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DUUBlrte.js";import"./composite-DrRmP47D.js";import"./CSPContext-DOwkrrZA.js";const{expect:o,userEvent:l,waitFor:L,within:p}=__STORYBOOK_MODULE_TEST__,W=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],I=["primary","secondary","tertiary","ghost","link"],U=["xsmall","small","medium","regular","large"],_=["xxsmall",...U],Rt={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","fullWidth","wrapLabel","align","inset","muted","inlineLink","linkUnderline","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:W},emphasis:{control:"select",options:I},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},wrapLabel:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},linkUnderline:{control:"select",options:["default","interaction"],if:{arg:"emphasis",eq:"link"},description:"For standalone link buttons, interaction underlines the label on hover and keyboard focus. Inline links keep their own styling."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:_},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","rounded","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},y={},x={args:{emphasis:"link",linkUnderline:"interaction",wrapLabel:!0,size:"small",children:"Oat drink prototype"}},g={render:()=>e.jsxs(F,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx($,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const a=p(t).getByRole("button",{name:"Formulation Guide"});a.focus(),await o(a).toHaveFocus(),await o(a).toHaveAttribute("data-inline-link","true")}},u={parameters:{controls:{disable:!0}},render:function(){const[a,r]=d.useState("Step 1");return e.jsx("div",{className:"pf-button-story-row",children:["Step 1","Step 2"].map(s=>{const c=s===a;return e.jsx(n,{size:"xsmall",emphasis:c?"primary":"ghost","aria-pressed":c,onClick:()=>r(s),children:s},s)})})},play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("button",{name:"Step 1",pressed:!0}),s=a.getByRole("button",{name:"Step 2",pressed:!1});await o(s).toHaveAttribute("data-size","xsmall"),await o(s).toHaveAttribute("data-emphasis","ghost"),r.focus(),await l.tab(),await o(s).toHaveFocus(),await l.keyboard("{Enter}"),await o(s).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("data-emphasis","primary"),await o(r).toHaveAttribute("aria-pressed","false"),await o(r).toHaveAttribute("data-emphasis","ghost"),await l.tab({shift:!0}),await l.keyboard(" "),await o(r).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("aria-pressed","false")}},v={render:function(){const[a,r]=d.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(n,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(F,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(D,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(q,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":a,onClick:()=>r(!a),children:["Show amount",a&&e.jsx(M,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("button",{name:"Sort by amount"});r.focus(),await o(r).toHaveFocus(),await l.tab(),await o(a.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await l.tab(),await l.keyboard(" "),await o(a.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},f={render:function(){const[a,r]=d.useState(!1),s=a?D:q;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":a,onClick:()=>r(!a),children:[e.jsx(s,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const a=p(t).getByRole("button",{name:"Currency & exchange rates"});await o(a).toHaveAttribute("aria-expanded","false"),a.focus(),await l.keyboard("{Enter}"),await o(a).toHaveAttribute("aria-expanded","true"),await l.keyboard(" "),await o(a).toHaveAttribute("aria-expanded","false")}},w={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(N,{"aria-hidden":"true"})})]},t))})},m={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"Back",children:e.jsx(G,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"secondary",size:"small",children:"Paste list"}),e.jsx(n,{emphasis:"secondary",size:"small",disabled:!0,children:"Paste list"})]})},B={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:W.flatMap(t=>I.map(a=>e.jsx(n,{intent:t,emphasis:a,children:t},`${t}-${a}`)))})},j={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[U.map(t=>e.jsx(n,{size:t,children:t},t)),_.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(i,{})},`icon-${t}`))]})},ne=I.filter(t=>t!=="link"),S={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:ne.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function ae(){const t=d.useId(),[a,r]=d.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(J,{items:[{value:"editor",label:"Editor"}],value:a,onValueChange:r,children:[e.jsx(Q,{"aria-labelledby":t,children:e.jsx(Z,{placeholder:"Select a role"})}),e.jsx(ee,{children:e.jsx(te,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!a,onClick:()=>r(null),children:[e.jsx(i,{"aria-hidden":"true"}),"Add Role"]})]})}const k={render:()=>e.jsx(ae,{}),play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("combobox",{name:"Organisation role"}),s=a.getByRole("button",{name:"Add Role"});await o(s).toBeDisabled();const c=getComputedStyle(s).color,T=getComputedStyle(s).borderTopColor,b=s.querySelector("svg");if(!b)throw new Error("Missing Add Role icon");const H=s.getClientRects().length>0;H&&(await o(T).not.toBe(c),await o(getComputedStyle(b).stroke).toBe(c)),await l.click(r),await l.click(await p(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await o(r).toHaveTextContent("Editor"),await o(s).toBeEnabled(),H&&await L(()=>{o(getComputedStyle(s).color).not.toBe(c),o(getComputedStyle(s).borderTopColor).not.toBe(T),o(getComputedStyle(b).stroke).toBe(getComputedStyle(s).color)}),await l.click(s),await o(r).toHaveTextContent("Select a role"),await o(s).toBeDisabled(),H&&await L(()=>{o(getComputedStyle(s).color).toBe(c),o(getComputedStyle(s).borderTopColor).toBe(T),o(getComputedStyle(b).stroke).toBe(c)})}},A={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,size:"xxsmall",shape:"rounded",iconTone:"muted","aria-label":"Rounded column action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",iconOnly:!0,size:"small",shape:"rounded","aria-label":"Rounded page action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(V,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},C={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},z={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(i,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(N,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(N,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(P,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(N,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(P,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(M,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(X,{})})]})]})},h={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(K,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(Y,{"aria-hidden":"true"})," Start chat"]})]})},O={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{emphasis:"tertiary",dashed:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add ingredient"]}),e.jsxs(n,{emphasis:"tertiary",dashed:!0,disabled:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add category"]})]})},R={render:function(){const[a,r]=d.useState("Ingredients");return e.jsx("nav",{"aria-label":"Form sections",className:"pf-button-story-stack",children:["General","Ingredients","Equipment"].map(s=>e.jsx(n,{emphasis:"ghost",align:"start",fullWidth:!0,"aria-current":s===a?"location":void 0,onClick:()=>r(s),children:s},s))})}},E={args:{wrapLabel:!0,emphasis:"secondary",size:"small",children:"Concept and requirements approved for the first production batch"}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:"{}",...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    emphasis: "link",
    linkUnderline: "interaction",
    wrapLabel: true,
    size: "small",
    children: "Oat drink prototype"
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:"The same row id stays focusable when selected. The host supplies the selection.",...u.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...w.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source},description:{story:"Secondary controls have one boundary. Tab through them to check the separate focus indicator.",...m.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...h.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: function Sections() {
    const [active, setActive] = useState("Ingredients");
    return <nav aria-label="Form sections" className="pf-button-story-stack">
        {["General", "Ingredients", "Equipment"].map(label => <Button key={label} emphasis="ghost" align="start" fullWidth aria-current={label === active ? "location" : undefined} onClick={() => setActive(label)}>
            {label}
          </Button>)}
      </nav>;
  }
}`,...R.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    wrapLabel: true,
    emphasis: "secondary",
    size: "small",
    children: "Concept and requirements approved for the first production batch"
  }
}`,...E.parameters?.docs?.source}}};const Et=["Playground","LineageTitle","InlineAction","RowIdentifiers","TableActions","MutedDisclosure","EditOnHover","SecondaryControls","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction","AddActions","SectionLocation","WrappedOutcomeLabel"];export{O as AddActions,k as AddRole,w as EditOnHover,A as IconOptions,g as InlineAction,x as LineageTitle,C as Links,B as Matrix,f as MutedDisclosure,y as Playground,u as RowIdentifiers,h as SecondaryAIAction,m as SecondaryControls,R as SectionLocation,j as Sizes,S as States,v as TableActions,z as V1Replacements,E as WrappedOutcomeLabel,Et as __namedExportsOrder,Rt as default};
