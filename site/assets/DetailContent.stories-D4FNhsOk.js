import{j as e}from"./iframe-Tsz3BOw7.js";/* empty css                      */import{D as g}from"./DetailHeader-D75hiMC9.js";import{D as m}from"./DetailSection-DX6mXeFR.js";import{D as v}from"./DetailTable-CnfhSb8e.js";import{K as h}from"./KeyValueList-jMOtnjUZ.js";import{T as c}from"./Typography-MAlpaoad.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-DaIV3zVI.js";import"./useTranslation-Ctc1-IGg.js";import"./collapsible-CRH6Xzod.js";import"./as-child-button-BK2LPT2l.js";import"./slot-obfhoaMW.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./CollapsiblePanel-DsqYuu6R.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./useCollapsiblePanel-yfotGEhP.js";import"./useControlled-Crbd7CGw.js";import"./useBaseUiId-Cxw_7qiq.js";import"./reason-parts-BfeavavP.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-_J6mcVv4.js";import"./useValueAsRef-CndMdOGW.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-8UQxj3_f.js";import"./chevron-down-yedwOhjP.js";import"./createLucideIcon-BvhwlY7g.js";import"./dot-BBRfWlgg.js";import"./tooltip-Di0DLECR.js";/* empty css                 */import"./overlay-anchored-Dos-xnAC.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./store-sIn0nS2x.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";import"./overlay-events-CA2dHOm2.js";/* empty css                            */import"./PopoverPopup-KOyz3g7s.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useValueChanged-GyeQSsL6.js";import"./inertValue-C89UoxsQ.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./PreviewCardPopup-WcCf8ryk.js";import"./use-group-length-BWHmMVte.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Pe={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "compact"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("No composition rows")).toBeVisible();
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Ingredients"
    });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Header provides entity identity and supporting description.</li>
        <li>Sections group authored headings with values or a detail table.</li>
        <li>Multi-value disclosures preserve their label while collapsed.</li>
        <li>
          Detail table group rows and indentation express the host's hierarchy.
        </li>
      </ol>
      <DetailContentExample {...args} />
    </div>
}`,...p.parameters?.docs?.source}}};const Ke=["Playground","Compact","Empty","Disclosure","Anatomy"];export{p as Anatomy,o as Compact,n as Disclosure,s as Empty,i as Playground,Ke as __namedExportsOrder,Pe as default};
