import{j as e}from"./iframe--tQF9L0Q.js";/* empty css                      */import{D as g}from"./DetailHeader-DwBfEHM3.js";import{D as m}from"./DetailSection-DJ09kzAJ.js";import{D as v}from"./DetailTable-CN18Tl-6.js";import{K as h}from"./KeyValueList-Bfc1Wz_I.js";import{T as c}from"./Typography-bStY9ZgJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-CD0m3I-Y.js";import"./useTranslation-R5E1Yrpi.js";import"./collapsible-bpJwys95.js";import"./as-child-button-BRIK1qJO.js";import"./slot-DmU2S21H.js";import"./useRender-D4ymGN2Y.js";import"./useRenderElement-DoyzuBCm.js";import"./CollapsiblePanel-BgUGJeix.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useCollapsiblePanel-v98d6C1z.js";import"./useControlled-BqbDyJmB.js";import"./useBaseUiId-k_fz_SQe.js";import"./reason-parts-WXlEnI3Y.js";import"./useTransitionStatus-B48Rk3-o.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BVc6vdA_.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CfoydsCM.js";import"./chevron-down-Hz9BIsUJ.js";import"./createLucideIcon-uVY4LbOK.js";import"./dot-CDahYKNS.js";import"./tooltip-Cm1yyG1t.js";/* empty css                 */import"./overlay-anchored-CAgGehdj.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-CaKY2so7.js";import"./ReactStore-DTLGyVN7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./FloatingRootStore-B7dpRLTW.js";import"./store-D2E6d0Z0.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./overlay-events-M_UiAYJI.js";/* empty css                            */import"./PopoverPopup-sTdw_RLl.js";import"./useTriggerFocusGuards-C2OuZgtC.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./useValueChanged-DeYQTMtY.js";import"./inertValue-B2aEd7f7.js";import"./useTriggerSwitchTransition-DM_zOmpz.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./PreviewCardPopup-C0PjLTXM.js";import"./use-group-length-BRptrIju.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Pe={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
