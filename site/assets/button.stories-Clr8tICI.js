import{j as e,r as C}from"./iframe-Cld12ChX.js";import{B as n}from"./button-BwAwrJaq.js";import{T as N}from"./text-VW9CaUNC.js";import{A as L}from"./arrow-up-right-CrvGdEys.js";import{C as T}from"./chevron-down-Z9r7I_CX.js";import{C as I}from"./chevron-right-CXRBAX9k.js";import{C as P}from"./check-OWeWabbt.js";import{P as k}from"./pencil-_sZLHS27.js";import{P as r}from"./plus-CjcXZ7oC.js";import{F as M}from"./file-text-Dy0WjgrT.js";import{T as R}from"./trash-2-DL4uZYeo.js";import{X as q}from"./x-BxYtBuah.js";import{S as W}from"./sparkle-eJT6WDRn.js";import{M as _}from"./message-square-YCRygkQz.js";import{S as $,a as V,b as U,c as G,d as X}from"./select-RFRjZsBH.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-BTe6p0VN.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C-eGulrZ.js";import"./useButton-VEsODvxV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useRenderElement-CA0pG72-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-XTfbM9Ix.js";import"./createLucideIcon-ChrHQaGe.js";import"./useRender-C1ARz6q1.js";/* empty css                    */import"./floating-BNEmHnI0.js";import"./icon-HeBdruAj.js";import"./SelectSeparator-Dg8G2edx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./reason-parts-0aWmHeVY.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./useAnimationFrame-B8bjdPx4.js";import"./useOnMount-C008nIH9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-FdTYNa1-.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./useTimeout-Bh7zSkQk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CMwMkUOg.js";import"./useValueAsRef-DEt09udl.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C8B-Glfo.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./useTypeahead-BzjgQbmQ.js";import"./inertValue-DRFX7EUF.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./usePositioner-DH2etGhW.js";import"./DirectionContext-SVD5npQi.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CrTcDCIP.js";import"./composite-DrRmP47D.js";import"./CSPContext-BnrEz3-7.js";const{expect:a,userEvent:l,waitFor:E,within:p}=__STORYBOOK_MODULE_TEST__,H=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],O=["primary","secondary","tertiary","ghost","link"],F=["xsmall","small","medium","regular","large"],D=["xxsmall",...F],bt={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","fullWidth","align","inset","muted","inlineLink","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:H},emphasis:{control:"select",options:O},fullWidth:{control:"boolean",if:{arg:"iconOnly",eq:!1}},align:{control:"select",options:["start","center","end","between"],if:{arg:"iconOnly",eq:!1},description:"Use between for a label and its trailing glyph. Center is the default."},inset:{control:"select",options:["default","comfortable"],if:{arg:"size",eq:"medium"}},muted:{control:"boolean",if:{arg:"emphasis",eq:"ghost"},description:"Action ghost labels inherit the foreground on hover and keyboard focus. Use Text with tone=inherit for a styled label."},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:D},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},m={},h={render:()=>e.jsxs(N,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(L,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const o=p(t).getByRole("button",{name:"Formulation Guide"});o.focus(),await a(o).toHaveFocus(),await a(o).toHaveAttribute("data-inline-link","true")}},b={render:function(){const[o,i]=C.useState(!1);return e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs(n,{emphasis:"ghost",size:"xsmall",fullWidth:!0,align:"end",muted:!0,children:[e.jsx(N,{render:e.jsx("span",{}),tone:"inherit",weight:"semibold",children:"Sort by amount"}),e.jsx(T,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"tertiary",fullWidth:!0,align:"between",inset:"comfortable",children:["Choose ingredient",e.jsx(I,{"aria-hidden":"true"})]}),e.jsxs(n,{emphasis:"ghost",size:"small",fullWidth:!0,align:"between","aria-pressed":o,onClick:()=>i(!o),children:["Show amount",o&&e.jsx(P,{"aria-hidden":"true"})]})]})},play:async({canvasElement:t})=>{const o=p(t),i=o.getByRole("button",{name:"Sort by amount"});i.focus(),await a(i).toHaveFocus(),await l.tab(),await a(o.getByRole("button",{name:"Choose ingredient"})).toHaveFocus(),await l.tab(),await l.keyboard(" "),await a(o.getByRole("button",{name:"Show amount"})).toHaveAttribute("aria-pressed","true")}},y={render:function(){const[o,i]=C.useState(!1),s=o?T:I;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":o,onClick:()=>i(!o),children:[e.jsx(s,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const o=p(t).getByRole("button",{name:"Currency & exchange rates"});await a(o).toHaveAttribute("aria-expanded","false"),o.focus(),await l.keyboard("{Enter}"),await a(o).toHaveAttribute("aria-expanded","true"),await l.keyboard(" "),await a(o).toHaveAttribute("aria-expanded","false")}},x={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(k,{"aria-hidden":"true"})})]},t))})},g={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:H.flatMap(t=>O.map(o=>e.jsx(n,{intent:t,emphasis:o,children:t},`${t}-${o}`)))})},v={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[F.map(t=>e.jsx(n,{size:t,children:t},t)),D.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(r,{})},`icon-${t}`))]})},K=O.filter(t=>t!=="link"),f={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:K.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function Y(){const t=C.useId(),[o,i]=C.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs($,{items:[{value:"editor",label:"Editor"}],value:o,onValueChange:i,children:[e.jsx(V,{"aria-labelledby":t,children:e.jsx(U,{placeholder:"Select a role"})}),e.jsx(G,{children:e.jsx(X,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!o,onClick:()=>i(null),children:[e.jsx(r,{"aria-hidden":"true"}),"Add Role"]})]})}const B={render:()=>e.jsx(Y,{}),play:async({canvasElement:t})=>{const o=p(t),i=o.getByRole("combobox",{name:"Organisation role"}),s=o.getByRole("button",{name:"Add Role"});await a(s).toBeDisabled();const c=getComputedStyle(s).color,A=getComputedStyle(s).borderTopColor,u=s.querySelector("svg");if(!u)throw new Error("Missing Add Role icon");const z=s.getClientRects().length>0;z&&(await a(A).not.toBe(c),await a(getComputedStyle(u).stroke).toBe(c)),await l.click(i),await l.click(await p(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await a(i).toHaveTextContent("Editor"),await a(s).toBeEnabled(),z&&await E(()=>{a(getComputedStyle(s).color).not.toBe(c),a(getComputedStyle(s).borderTopColor).not.toBe(A),a(getComputedStyle(u).stroke).toBe(getComputedStyle(s).color)}),await l.click(s),await a(i).toHaveTextContent("Select a role"),await a(s).toBeDisabled(),z&&await E(()=>{a(getComputedStyle(s).color).toBe(c),a(getComputedStyle(s).borderTopColor).toBe(A),a(getComputedStyle(u).stroke).toBe(c)})}},w={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(r,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(M,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(r,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(r,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(r,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(r,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},j={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},S={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(r,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(r,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(r,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(k,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(k,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(R,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(k,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(R,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(P,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(q,{})})]})]})},d={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(W,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(_,{"aria-hidden":"true"})," Start chat"]})]})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...d.parameters?.docs?.description}}};const yt=["Playground","InlineAction","TableActions","MutedDisclosure","EditOnHover","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction"];export{B as AddRole,x as EditOnHover,w as IconOptions,h as InlineAction,j as Links,g as Matrix,y as MutedDisclosure,m as Playground,d as SecondaryAIAction,v as Sizes,f as States,b as TableActions,S as V1Replacements,yt as __namedExportsOrder,bt as default};
