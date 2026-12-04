import{j as e}from"./iframe-Drn7hyHy.js";/* empty css                      */import{D as g}from"./DetailHeader-CGe8OHoY.js";import{D as m}from"./DetailSection-BZkc3C6h.js";import{D as v}from"./DetailTable-C3yKgy4m.js";import{K as h}from"./KeyValueList-6Aww_4so.js";import{T as c}from"./Typography-DmXI_RdD.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-Wa-x3Yub.js";import"./useTranslation-CVussIuC.js";import"./collapsible-BpAiDG5K.js";import"./as-child-button-D4T9mz-I.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./CollapsiblePanel-Ck0UpwOw.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useCollapsiblePanel-D2HD14aw.js";import"./useControlled-BHwh2lf9.js";import"./useBaseUiId-BsoioPR9.js";import"./reason-parts-C2xs1faM.js";import"./useTransitionStatus-eNBFq3yi.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useOnMount-B0erdX5F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DllDLusv.js";import"./useValueAsRef-BeL2Wele.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DlXV7hyX.js";import"./chevron-down-e6b0yNOH.js";import"./createLucideIcon-pBB3pTSO.js";import"./dot-DQKtklmO.js";import"./tooltip-C0uSpsvI.js";/* empty css                 */import"./overlay-anchored-H0lza-n9.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-DbK2Wj7L.js";import"./ReactStore-C9CS-M-B.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./FloatingRootStore-DL_sGpmT.js";import"./element-BwB3TpQJ.js";import"./store-NsX_HItp.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";import"./overlay-events-CYr_3mVn.js";/* empty css                            */import"./PopoverPopup-CMe7pn-k.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./useValueChanged-CGqJW5GD.js";import"./inertValue-B_C88sW4.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Ke={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Me=["Playground","Compact","Empty","Disclosure","Anatomy"];export{p as Anatomy,o as Compact,n as Disclosure,s as Empty,i as Playground,Me as __namedExportsOrder,Ke as default};
