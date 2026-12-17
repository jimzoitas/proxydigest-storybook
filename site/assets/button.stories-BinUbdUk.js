import{j as e,r as d}from"./iframe-BcOYpcWY.js";import{B as n}from"./button-Zkd6m1Se.js";import{T as P}from"./text-BvWowrK1.js";import{A as _}from"./arrow-up-right-C1iAw5Ix.js";import{C as L}from"./chevron-down-DnpFw_2s.js";import{C as F}from"./chevron-right-Ndkep4uX.js";import{C as D}from"./check-tLvhnelE.js";import{P as O}from"./pencil-DkdmvgXM.js";import{P as i}from"./plus-DcekrBpH.js";import{F as $}from"./file-text-ded7x9rv.js";import{T as I}from"./trash-2-CLGQioCr.js";import{X as G}from"./x-Cvz84nDN.js";import{S as V}from"./sparkle-LRL9Mjj4.js";import{M as U}from"./message-square-DUNgdDuB.js";import{S as X,a as K,b as Y,c as J,d as Q}from"./select-BEbOS4am.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-CS4cdNbV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DGZVPaVi.js";import"./useButton-3Uf1TgzP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useRenderElement-DyMwniRW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfifObJd.js";import"./createLucideIcon-oqhuIa7W.js";import"./tooltip-B2FY7A_v.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C9aMKk2c.js";import"./ReactStore-Csl9-1MM.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dvg5ymzG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./useTimeout-8I7vJMK6.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./store-CUQHF11P.js";import"./useValueAsRef-CP3rzHTb.js";import"./useBaseUiId-DGXb0Vn4.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./useRender-B_pNanPG.js";/* empty css                    */import"./icon-Bbxosy55.js";import"./SelectSeparator-ow85SinS.js";import"./ListboxSeparator-DvonQSMv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BI4SCaje.js";import"./useSetFieldFocused-C--XwkyH.js";import"./getPseudoElementBounds-CulU_aIe.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-EyebiAzX.js";import"./useOpenInteractionType-CB0BylrP.js";import"./useTypeahead-l6heBnMB.js";import"./inertValue-CkLEgfZU.js";import"./CompositeList-MLxddMaW.js";import"./useCompositeListItem-CuTiWwBv.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CPqUn6qk.js";import"./composite-DrRmP47D.js";import"./CSPContext-C84yF0AP.js";const{expect:o,userEvent:l,waitFor:T,within:p}=__STORYBOOK_MODULE_TEST__,q=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],H=["primary","secondary","tertiary","ghost","link"],M=["xsmall","small","medium","regular","large"],W=["xxsmall",...M],At={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","fullWidth","wrapLabel","align","inset","muted","inlineLink","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:q},emphasis:{control:"select",options:H},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},wrapLabel:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:W},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},b={},y={render:()=>e.jsxs(P,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(_,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const a=p(t).getByRole("button",{name:"Formulation Guide"});a.focus(),await o(a).toHaveFocus(),await o(a).toHaveAttribute("data-inline-link","true")}},u={parameters:{controls:{disable:!0}},render:function(){const[a,r]=d.useState("Step 1");return e.jsx("div",{className:"pf-button-story-row",children:["Step 1","Step 2"].map(s=>{const c=s===a;return e.jsx(n,{size:"xsmall",emphasis:c?"primary":"ghost","aria-pressed":c,onClick:()=>r(s),children:s},s)})})},play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("button",{name:"Step 1",pressed:!0}),s=a.getByRole("button",{name:"Step 2",pressed:!1});await o(s).toHaveAttribute("data-size","xsmall"),await o(s).toHaveAttribute("data-emphasis","ghost"),r.focus(),await l.tab(),await o(s).toHaveFocus(),await l.keyboard("{Enter}"),await o(s).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("data-emphasis","primary"),await o(r).toHaveAttribute("aria-pressed","false"),await o(r).toHaveAttribute("data-emphasis","ghost"),await l.tab({shift:!0}),await l.keyboard(" "),await o(r).toHaveAttribute("aria-pressed","true"),await o(s).toHaveAttribute("aria-pressed","false")}},x={render:function(){const[a,r]=d.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(n,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(P,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(L,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(F,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":a,onClick:()=>r(!a),children:["Show amount",a&&e.jsx(D,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("button",{name:"Sort by amount"});r.focus(),await o(r).toHaveFocus(),await l.tab(),await o(a.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await l.tab(),await l.keyboard(" "),await o(a.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},g={render:function(){const[a,r]=d.useState(!1),s=a?L:F;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":a,onClick:()=>r(!a),children:[e.jsx(s,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const a=p(t).getByRole("button",{name:"Currency & exchange rates"});await o(a).toHaveAttribute("aria-expanded","false"),a.focus(),await l.keyboard("{Enter}"),await o(a).toHaveAttribute("aria-expanded","true"),await l.keyboard(" "),await o(a).toHaveAttribute("aria-expanded","false")}},v={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(O,{"aria-hidden":"true"})})]},t))})},f={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:q.flatMap(t=>H.map(a=>e.jsx(n,{intent:t,emphasis:a,children:t},`${t}-${a}`)))})},w={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[M.map(t=>e.jsx(n,{size:t,children:t},t)),W.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(i,{})},`icon-${t}`))]})},Z=H.filter(t=>t!=="link"),B={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:Z.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function ee(){const t=d.useId(),[a,r]=d.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(X,{items:[{value:"editor",label:"Editor"}],value:a,onValueChange:r,children:[e.jsx(K,{"aria-labelledby":t,children:e.jsx(Y,{placeholder:"Select a role"})}),e.jsx(J,{children:e.jsx(Q,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!a,onClick:()=>r(null),children:[e.jsx(i,{"aria-hidden":"true"}),"Add Role"]})]})}const j={render:()=>e.jsx(ee,{}),play:async({canvasElement:t})=>{const a=p(t),r=a.getByRole("combobox",{name:"Organisation role"}),s=a.getByRole("button",{name:"Add Role"});await o(s).toBeDisabled();const c=getComputedStyle(s).color,R=getComputedStyle(s).borderTopColor,h=s.querySelector("svg");if(!h)throw new Error("Missing Add Role icon");const N=s.getClientRects().length>0;N&&(await o(R).not.toBe(c),await o(getComputedStyle(h).stroke).toBe(c)),await l.click(r),await l.click(await p(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await o(r).toHaveTextContent("Editor"),await o(s).toBeEnabled(),N&&await T(()=>{o(getComputedStyle(s).color).not.toBe(c),o(getComputedStyle(s).borderTopColor).not.toBe(R),o(getComputedStyle(h).stroke).toBe(getComputedStyle(s).color)}),await l.click(s),await o(r).toHaveTextContent("Select a role"),await o(s).toBeDisabled(),N&&await T(()=>{o(getComputedStyle(s).color).toBe(c),o(getComputedStyle(s).borderTopColor).toBe(R),o(getComputedStyle(h).stroke).toBe(c)})}},S={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx($,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},k={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},A={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(i,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(I,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(O,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(I,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(D,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(G,{})})]})]})},m={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(V,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(U,{"aria-hidden":"true"})," Start chat"]})]})},C={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{emphasis:"tertiary",dashed:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add ingredient"]}),e.jsxs(n,{emphasis:"tertiary",dashed:!0,disabled:!0,children:[e.jsx(i,{"aria-hidden":"true"}),"Add category"]})]})},z={render:function(){const[a,r]=d.useState("Ingredients");return e.jsx("nav",{"aria-label":"Form sections",className:"pf-button-story-stack",children:["General","Ingredients","Equipment"].map(s=>e.jsx(n,{emphasis:"ghost",align:"start",fullWidth:!0,"aria-current":s===a?"location":void 0,onClick:()=>r(s),children:s},s))})}},E={args:{wrapLabel:!0,emphasis:"secondary",size:"small",children:"Concept and requirements approved for the first production batch"}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:"The same row id stays focusable when selected. The host supplies the selection.",...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...m.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: function Sections() {
    const [active, setActive] = useState("Ingredients");
    return <nav aria-label="Form sections" className="pf-button-story-stack">
        {["General", "Ingredients", "Equipment"].map(label => <Button key={label} emphasis="ghost" align="start" fullWidth aria-current={label === active ? "location" : undefined} onClick={() => setActive(label)}>
            {label}
          </Button>)}
      </nav>;
  }
}`,...z.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    wrapLabel: true,
    emphasis: "secondary",
    size: "small",
    children: "Concept and requirements approved for the first production batch"
  }
}`,...E.parameters?.docs?.source}}};const Ct=["Playground","InlineAction","RowIdentifiers","TableActions","MutedDisclosure","EditOnHover","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction","AddActions","SectionLocation","WrappedOutcomeLabel"];export{C as AddActions,j as AddRole,v as EditOnHover,S as IconOptions,y as InlineAction,k as Links,f as Matrix,g as MutedDisclosure,b as Playground,u as RowIdentifiers,m as SecondaryAIAction,z as SectionLocation,w as Sizes,B as States,x as TableActions,A as V1Replacements,E as WrappedOutcomeLabel,Ct as __namedExportsOrder,At as default};
