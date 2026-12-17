import{j as e}from"./iframe-jv1RVk8K.js";/* empty css                      */import{D as g}from"./DetailHeader-Dcagyauk.js";import{D as m}from"./DetailSection-D6jgQyyo.js";import{D as v}from"./DetailTable-NVUHt-TI.js";import{K as h}from"./KeyValueList-C6jLJPXm.js";import{T as c}from"./Typography-BQ5Km10B.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-C6I_GQu-.js";import"./useTranslation-DdOJ-Bzv.js";import"./collapsible-oh5fCNne.js";import"./as-child-button-B2j4vBTU.js";import"./slot-CIs6jXcg.js";import"./useRender-C0cG7R_9.js";import"./useRenderElement-DVMNZezY.js";import"./CollapsiblePanel-CmyxyjgO.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useCollapsiblePanel-CdgTDn97.js";import"./useControlled-C8426euX.js";import"./useBaseUiId-CqqwLf6j.js";import"./reason-parts-gfPtZQHB.js";import"./useTransitionStatus-D1cWgm0N.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Bymt7yvz.js";import"./useValueAsRef-CviKAiOV.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BTNRpA-9.js";import"./chevron-down-DEK6m2aj.js";import"./createLucideIcon-SHkVSDFP.js";import"./dot-9dYbPkT4.js";import"./tooltip-VIEKObbr.js";/* empty css                 */import"./overlay-anchored-BPuyjdFC.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./store-BLT_I0fS.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./overlay-events-BeEA6Z_6.js";/* empty css                            */import"./PopoverPopup-CXf3ab4z.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./useOpenInteractionType-BZEHztFK.js";import"./useValueChanged-B7EjYNKX.js";import"./inertValue-Bs6y77Op.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./PreviewCardPopup-BRHRk71K.js";import"./use-group-length-CmggOzYl.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Pe={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
