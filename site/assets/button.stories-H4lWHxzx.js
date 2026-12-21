import{j as e,r as p}from"./iframe-BBISzmCI.js";import{B as a}from"./button-Cn_tPoD8.js";import{F as W}from"./floating-button-BKD7tlNE.js";import{C as L}from"./chevron-down-BnyrXYkX.js";import{T as G}from"./text-CTQklgS1.js";import{A as X}from"./arrow-up-right-BwohoRKT.js";import{C as U}from"./chevron-right-CAoMv52Z.js";import{C as _}from"./check-BvM7-eVj.js";import{P as T}from"./pencil-CeIleEQ4.js";import{A as K}from"./arrow-left-BTHV38Ec.js";import{P as i}from"./plus-DUPugCju.js";import{F as Y}from"./file-text-DxcVlas-.js";import{T as q}from"./trash-2-DKWwhO4N.js";import{X as J}from"./x-Dj65AL25.js";import{S as Q}from"./sparkle-DosgePHr.js";import{M as Z}from"./message-square-BS8QdPEP.js";import{S as ee,a as te,b as ne,c as ae,d as se}from"./select-BJEVv-yz.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-Cvi9FYG6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-JaNEqThB.js";import"./useButton-TGvxt90D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DDITVl-3.js";import"./createLucideIcon-D50Xmh0v.js";import"./tooltip-CTZJKCxP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZBe7xgk.js";import"./ReactStore-Bb1K8Hvp.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CFO_jWR0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useOnMount-BYuI2ix4.js";import"./useTimeout-D3SxpvOQ.js";import"./useTransitionStatus-BH9lDyop.js";import"./store-PpR6QJfq.js";import"./useValueAsRef-DD6NltCK.js";import"./useBaseUiId-DG92bvco.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./useRender-D5pxNUx1.js";/* empty css                    */import"./icon-UXBazCzf.js";import"./SelectSeparator-CK2xFkB5.js";import"./ListboxSeparator-Dm7idFrC.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BMNC4SoG.js";import"./useSetFieldFocused--Xi4dqEj.js";import"./getPseudoElementBounds-Cq8pzmJ9.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DHm8UtBL.js";import"./useOpenInteractionType-BXiGD8up.js";import"./useTypeahead-DGxfa-W2.js";import"./inertValue-DMeClmT9.js";import"./CompositeList-DfqJSdnS.js";import"./useCompositeListItem-BZmXtD-P.js";import"./useAnchoredPopupScrollLock-NqY1SE6R.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-7bK4gPkt.js";import"./composite-DrRmP47D.js";import"./CSPContext-CVGcteo_.js";const{expect:o,userEvent:l,waitFor:M,within:d}=__STORYBOOK_MODULE_TEST__,D=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],I=["primary","secondary","tertiary","ghost","link"],$=["xsmall","small","medium","regular","large"],V=["xxsmall",...$],Tt={title:"Design System Package/Button",component:a,parameters:{controls:{include:["children","intent","emphasis","fullWidth","wrapLabel","align","inset","muted","inlineLink","linkUnderline","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:D},emphasis:{control:"select",options:I},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},wrapLabel:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},linkUnderline:{control:"select",options:["default","interaction"],if:{arg:"emphasis",eq:"link"},description:"For standalone link buttons, interaction underlines the label on hover and keyboard focus. Inline links keep their own styling."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:V},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","rounded","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},g={},u={args:{children:"Go to latest",iconOnly:!0,emphasis:"tertiary",size:"regular"},render:({children:t,...n})=>e.jsx(W,{...n,"aria-label":n.iconOnly?String(t):void 0,children:n.iconOnly?e.jsx(L,{"aria-hidden":"true"}):t}),play:async({canvasElement:t})=>{const n=d(t).getByRole("button",{name:"Go to latest"});n.focus(),await o(n).toHaveFocus(),await o(n).toHaveAttribute("data-shape","circle")}},x={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-button-story-grid",children:D.flatMap(t=>I.map(n=>e.jsxs(W,{intent:t,emphasis:n,children:[t," ",n]},t+n)))})},v={args:{emphasis:"link",linkUnderline:"interaction",wrapLabel:!0,size:"small",children:"Oat drink prototype"}},f={render:()=>e.jsxs(G,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(a,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(X,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const n=d(t).getByRole("button",{name:"Formulation Guide"});n.focus(),await o(n).toHaveFocus(),await o(n).toHaveAttribute("data-inline-link","true")}},m={parameters:{controls:{disable:!0}},render:function(){const[n,r]=p.useState("Step 1");return e.jsx("div",{className:"pf-button-story-row",children:["Step 1","Step 2"].map(s=>{const c=s===n;return e.jsx(a,{size:"xsmall",emphasis:c?"primary":"ghost","aria-pressed":c,onClick:()=>r(s),children:s},s)})})},play:async({canvasElement:t})=>{const n=d(t),r=n.getByRole("button",{name:"Step 1",pressed:!0}),s=n.getByRole("button",{name:"Step 2",pressed:!1});await o(s).toHaveAttribute("data-size","xsmall"),await o(s).toHaveAttribute("data-emphasis","ghost"),r.focus(),await l.tab(),await o(s).toHaveFocus(),await l.keyboard("{Enter}"),await o(s).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("data-emphasis","primary"),await o(r).toHaveAttribute("aria-pressed","false"),await o(r).toHaveAttribute("data-emphasis","ghost"),await l.tab({shift:!0}),await l.keyboard(" "),await o(r).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("aria-pressed","false")}},w={render:function(){const[n,r]=p.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(a,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(G,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(L,{"aria-hidden":"true"})]}),e.jsxs(a,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(U,{"aria-hidden":"true"})]}),e.jsxs(a,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":n,onClick:()=>r(!n),children:["Show amount",n&&e.jsx(_,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const n=d(t),r=n.getByRole("button",{name:"Sort by amount"});r.focus(),await o(r).toHaveFocus(),await l.tab(),await o(n.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await l.tab(),await l.keyboard(" "),await o(n.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},B={render:function(){const[n,r]=p.useState(!1),s=n?L:U;return e.jsxs(a,{emphasis:"link",inlineLink:"muted","aria-expanded":n,onClick:()=>r(!n),children:[e.jsx(s,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const n=d(t).getByRole("button",{name:"Currency & exchange rates"});await o(n).toHaveAttribute("aria-expanded","false"),n.focus(),await l.keyboard("{Enter}"),await o(n).toHaveAttribute("aria-expanded","true"),await l.keyboard(" "),await o(n).toHaveAttribute("aria-expanded","false")}},j={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(a,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(T,{"aria-hidden":"true"})})]},t))})},h={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(a,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"Back",children:e.jsx(K,{"aria-hidden":"true"})}),e.jsx(a,{emphasis:"secondary",size:"small",children:"Paste list"}),e.jsx(a,{emphasis:"secondary",size:"small",disabled:!0,children:"Paste list"})]})},S={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:D.flatMap(t=>I.map(n=>e.jsx(a,{intent:t,emphasis:n,children:t},`${t}-${n}`)))})},k={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[$.map(t=>e.jsx(a,{size:t,children:t},t)),V.map(t=>e.jsx(a,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(i,{})},`icon-${t}`))]})},oe=I.filter(t=>t!=="link"),A={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:oe.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(a,{emphasis:t,children:"Rest"}),e.jsx(a,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(a,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(a,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(a,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function re(){const t=p.useId(),[n,r]=p.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(ee,{items:[{value:"editor",label:"Editor"}],value:n,onValueChange:r,children:[e.jsx(te,{"aria-labelledby":t,children:e.jsx(ne,{placeholder:"Select a role"})}),e.jsx(ae,{children:e.jsx(se,{value:"editor",children:"Editor"})})]})]}),e.jsxs(a,{emphasis:"tertiary",disabled:!n,onClick:()=>r(null),children:[e.jsx(i,{"aria-hidden":"true"}),"Add Role"]})]})}const C={render:()=>e.jsx(re,{}),play:async({canvasElement:t})=>{const n=d(t),r=n.getByRole("combobox",{name:"Organisation role"}),s=n.getByRole("button",{name:"Add Role"});await o(s).toBeDisabled();const c=getComputedStyle(s).color,F=getComputedStyle(s).borderTopColor,y=s.querySelector("svg");if(!y)throw new Error("Missing Add Role icon");const P=s.getClientRects().length>0;P&&(await o(F).not.toBe(c),await o(getComputedStyle(y).stroke).toBe(c)),await l.click(r),await l.click(await d(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await o(r).toHaveTextContent("Editor"),await o(s).toBeEnabled(),P&&await M(()=>{o(getComputedStyle(s).color).not.toBe(c),o(getComputedStyle(s).borderTopColor).not.toBe(F),o(getComputedStyle(y).stroke).toBe(getComputedStyle(s).color)}),await l.click(s),await o(r).toHaveTextContent("Select a role"),await o(s).toBeDisabled(),P&&await M(()=>{o(getComputedStyle(s).color).toBe(c),o(getComputedStyle(s).borderTopColor).toBe(F),o(getComputedStyle(y).stroke).toBe(c)})}},z={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(a,{emphasis:"ghost",iconOnly:!0,size:"xxsmall",shape:"rounded",iconTone:"muted","aria-label":"Rounded column action",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"tertiary",iconOnly:!0,size:"small",shape:"rounded","aria-label":"Rounded page action",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(Y,{"aria-hidden":"true"})}),e.jsx(a,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(i,{})}),e.jsx(a,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},O={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(a,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(a,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},E={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(a,{emphasis:"secondary",size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(a,{size:"medium",children:[e.jsx(i,{})," Add"]}),e.jsxs(a,{size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(a,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(T,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(a,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(T,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(a,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(q,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(a,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(T,{})}),e.jsx(a,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(q,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(a,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(_,{})}),e.jsx(a,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(J,{})})]})]})},b={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(a,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(Q,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(a,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(Z,{"aria-hidden":"true"})," Start chat"]})]})},R={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(a,{emphasis:"tertiary",dashed:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add ingredient"]}),e.jsxs(a,{emphasis:"tertiary",dashed:!0,disabled:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add category"]})]})},N={render:function(){const[n,r]=p.useState("Ingredients");return e.jsx("nav",{"aria-label":"Form sections",className:"pf-button-story-stack",children:["General","Ingredients","Equipment"].map(s=>e.jsx(a,{emphasis:"ghost",align:"start",fullWidth:!0,"aria-current":s===n?"location":void 0,onClick:()=>r(s),children:s},s))})}},H={args:{wrapLabel:!0,emphasis:"secondary",size:"small",children:"Concept and requirements approved for the first production batch"}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:"Use over moving content. The host chooses placement. Even ghost and link have an opaque base.",...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    emphasis: "link",
    linkUnderline: "interaction",
    wrapLabel: true,
    size: "small",
    children: "Oat drink prototype"
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source},description:{story:"The same row id stays focusable when selected. The host supplies the selection.",...m.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...j.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:"Secondary controls have one boundary. Tab through them to check the separate focus indicator.",...h.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...b.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Sections() {
    const [active, setActive] = useState("Ingredients");
    return <nav aria-label="Form sections" className="pf-button-story-stack">
        {["General", "Ingredients", "Equipment"].map(label => <Button key={label} emphasis="ghost" align="start" fullWidth aria-current={label === active ? "location" : undefined} onClick={() => setActive(label)}>
            {label}
          </Button>)}
      </nav>;
  }
}`,...N.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    wrapLabel: true,
    emphasis: "secondary",
    size: "small",
    children: "Concept and requirements approved for the first production batch"
  }
}`,...H.parameters?.docs?.source}}};const It=["Playground","Floating","FloatingEmphases","LineageTitle","InlineAction","RowIdentifiers","TableActions","MutedDisclosure","EditOnHover","SecondaryControls","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction","AddActions","SectionLocation","WrappedOutcomeLabel"];export{R as AddActions,C as AddRole,j as EditOnHover,u as Floating,x as FloatingEmphases,z as IconOptions,f as InlineAction,v as LineageTitle,O as Links,S as Matrix,B as MutedDisclosure,g as Playground,m as RowIdentifiers,b as SecondaryAIAction,h as SecondaryControls,N as SectionLocation,k as Sizes,A as States,w as TableActions,E as V1Replacements,H as WrappedOutcomeLabel,It as __namedExportsOrder,Tt as default};
