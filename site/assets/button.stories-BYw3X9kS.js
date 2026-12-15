import{j as e,r as A}from"./iframe-DPQBYHbS.js";import{B as n}from"./button-BTi9cylI.js";import{T as I}from"./text-BB61LUng.js";import{A as P}from"./arrow-up-right-Db1OUglr.js";import{C as H}from"./chevron-down-B0CjPuFG.js";import{C as D}from"./chevron-right-FZJDr-Ea.js";import{P as j}from"./pencil-B2SUJ8j5.js";import{P as i}from"./plus-DTgRPfRe.js";import{F as L}from"./file-text-BvgQa059.js";import{T as O}from"./trash-2-mvzn7dOt.js";import{C as F}from"./check-CnIjjQ2t.js";import{X as M}from"./x-DTczj3Od.js";import{S as _}from"./sparkle-DVikS0a4.js";import{M as $}from"./message-square-DtZwrTyC.js";import{S as q,a as V,b as G,c as U,d as X}from"./select-BJSUvWUX.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-DTfOoyAA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-0T4sRzOK.js";import"./useButton-MxsuoZcf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useRenderElement-qZWeweWk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_pw7FGh.js";import"./createLucideIcon-C57e4lWF.js";import"./useRender-D3cwkaeR.js";/* empty css                    */import"./floating-BNEmHnI0.js";import"./icon-0DCaE8Bb.js";import"./SelectSeparator-BLe3DlaX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DUYP4wPD.js";import"./reason-parts-DDHw2apc.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-gcuiBSpP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./useTimeout-CCs1BOoq.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzqfvdpJ.js";import"./useValueAsRef-DyCRRm18.js";import"./useSetFieldFocused-Cmn5tRWE.js";import"./useBaseUiId-rGMvcBCx.js";import"./getPseudoElementBounds-D-vTg-jT.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cb_wXTrx.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./useTypeahead-BQH_xHL2.js";import"./inertValue-DwC0a_SH.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./usePositioner-ESg4d9HL.js";import"./DirectionContext-DK6fXPio.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-b6EqxUjk.js";import"./composite-DrRmP47D.js";import"./CSPContext-DHLKbjLV.js";const{expect:s,userEvent:d,waitFor:R,within:S}=__STORYBOOK_MODULE_TEST__,E=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],z=["primary","secondary","tertiary","ghost","link"],N=["xsmall","small","medium","regular","large"],T=["xxsmall",...N],ht={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","inlineLink","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:E},emphasis:{control:"select",options:z},inlineLink:{control:"select",options:["off","action","muted"],mapping:{off:!1,action:!0,muted:"muted"},if:{arg:"emphasis",eq:"link"},description:"Action inherits the surrounding type and keeps an underline. Muted is a compact disclosure with a 12px caption and a 14px icon."},size:{control:"select",options:T},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","small","medium","large"]},iconTone:{control:"select",options:["default","action","muted"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},m={},u={render:()=>e.jsxs(I,{variant:"body-compact",tone:"muted",children:["Check the suggested quantities before use."," ",e.jsxs(n,{intent:"action",emphasis:"link",inlineLink:!0,children:["Formulation Guide",e.jsx(P,{"aria-hidden":"true"})]})]}),play:async({canvasElement:t})=>{const o=S(t).getByRole("button",{name:"Formulation Guide"});o.focus(),await s(o).toHaveFocus(),await s(o).toHaveAttribute("data-inline-link","true")}},h={render:function(){const[o,r]=A.useState(!1),a=o?H:D;return e.jsxs(n,{emphasis:"link",inlineLink:"muted","aria-expanded":o,onClick:()=>r(!o),children:[e.jsx(a,{"aria-hidden":"true"}),"Currency & exchange rates"]})},play:async({canvasElement:t})=>{const o=S(t).getByRole("button",{name:"Currency & exchange rates"});await s(o).toHaveAttribute("aria-expanded","false"),o.focus(),await d.keyboard("{Enter}"),await s(o).toHaveAttribute("aria-expanded","true"),await d.keyboard(" "),await s(o).toHaveAttribute("aria-expanded","false")}},x={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(j,{"aria-hidden":"true"})})]},t))})},y={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:E.flatMap(t=>z.map(o=>e.jsx(n,{intent:t,emphasis:o,children:t},`${t}-${o}`)))})},b={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[N.map(t=>e.jsx(n,{size:t,children:t},t)),T.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(i,{})},`icon-${t}`))]})},K=z.filter(t=>t!=="link"),g={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:K.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function Y(){const t=A.useId(),[o,r]=A.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(q,{items:[{value:"editor",label:"Editor"}],value:o,onValueChange:r,children:[e.jsx(V,{"aria-labelledby":t,children:e.jsx(G,{placeholder:"Select a role"})}),e.jsx(U,{children:e.jsx(X,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!o,onClick:()=>r(null),children:[e.jsx(i,{"aria-hidden":"true"}),"Add Role"]})]})}const v={render:()=>e.jsx(Y,{}),play:async({canvasElement:t})=>{const o=S(t),r=o.getByRole("combobox",{name:"Organisation role"}),a=o.getByRole("button",{name:"Add Role"});await s(a).toBeDisabled();const l=getComputedStyle(a).color,k=getComputedStyle(a).borderTopColor,p=a.querySelector("svg");if(!p)throw new Error("Missing Add Role icon");const C=a.getClientRects().length>0;C&&(await s(k).not.toBe(l),await s(getComputedStyle(p).stroke).toBe(l)),await d.click(r),await d.click(await S(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await s(r).toHaveTextContent("Editor"),await s(a).toBeEnabled(),C&&await R(()=>{s(getComputedStyle(a).color).not.toBe(l),s(getComputedStyle(a).borderTopColor).not.toBe(k),s(getComputedStyle(p).stroke).toBe(getComputedStyle(a).color)}),await d.click(a),await s(r).toHaveTextContent("Select a role"),await s(a).toBeDisabled(),C&&await R(()=>{s(getComputedStyle(a).color).toBe(l),s(getComputedStyle(a).borderTopColor).toBe(k),s(getComputedStyle(p).stroke).toBe(l)})}},B={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",size:"xxsmall",iconOnly:!0,iconSize:"small",iconTone:"muted","aria-label":"View ingredient details",children:e.jsx(L,{"aria-hidden":"true"})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(i,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},f={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},w={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(i,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(i,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(j,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(j,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(j,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(O,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(F,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(M,{})})]})]})},c={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(_,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx($,{"aria-hidden":"true"})," Start chat"]})]})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...c.parameters?.docs?.description}}};const xt=["Playground","InlineAction","MutedDisclosure","EditOnHover","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction"];export{v as AddRole,x as EditOnHover,B as IconOptions,u as InlineAction,f as Links,y as Matrix,h as MutedDisclosure,m as Playground,c as SecondaryAIAction,b as Sizes,g as States,w as V1Replacements,xt as __namedExportsOrder,ht as default};
