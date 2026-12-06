import{j as e}from"./iframe-BvKG2hmr.js";/* empty css                      */import{D as g}from"./DetailHeader-BBah6OW3.js";import{D as m}from"./DetailSection-DumX_4Gy.js";import{D as v}from"./DetailTable-RFQHjWjC.js";import{K as h}from"./KeyValueList-CBauLlIN.js";import{T as c}from"./Typography-B_qwXijk.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-BvdZn9bi.js";import"./useTranslation-BP-9cncP.js";import"./collapsible-BbwtufMO.js";import"./as-child-button-6O4bFs2y.js";import"./slot-DLbtRy8Y.js";import"./useRender-1rHdIjrU.js";import"./useRenderElement-D3syHyt7.js";import"./CollapsiblePanel-DjX1nuCo.js";import"./useIsoLayoutEffect-BYK1Xqk2.js";import"./useCollapsiblePanel-BAL510-B.js";import"./useControlled-CzSlHXVu.js";import"./useBaseUiId-CgG5Qfj8.js";import"./reason-parts-BLsju6ow.js";import"./useTransitionStatus-D8PXNEVT.js";import"./useAnimationFrame-DlNPZ51J.js";import"./useOnMount-BWrcHFFk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Bz8Z_ki0.js";import"./useValueAsRef-Cr94Wo-c.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DxPmPj24.js";import"./chevron-down-DnhMIHfC.js";import"./createLucideIcon-7gZeaaV_.js";import"./dot-aILQ33c1.js";import"./tooltip-pz2QGGBm.js";/* empty css                 */import"./overlay-anchored-BWCz6oGM.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-BD7NL93q.js";import"./ReactStore-BJA3loKW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./FloatingRootStore-aY10jeDd.js";import"./element-BwB3TpQJ.js";import"./store-CtHdYDeG.js";import"./safePolygon-CvAX8Ztm.js";import"./useFocus-DdByACpW.js";import"./usePopupHandleStore-BNuX56hY.js";import"./FloatingPortalLite-GGq7c7sF.js";import"./usePositioner-BaKkcufY.js";import"./DirectionContext-CkVjLvmb.js";import"./overlay-events-I-lTTOe5.js";/* empty css                            */import"./PopoverPopup-BbnK6Pl2.js";import"./useTriggerFocusGuards-Cbu_cTiR.js";import"./useOpenInteractionType-Cafj4Fjr.js";import"./useValueChanged-BZJCMJT2.js";import"./inertValue-B6Fdz9wQ.js";import"./useTriggerSwitchTransition-Bn2IWFBN.js";import"./useAnchoredPopupScrollLock-CF9dSKpk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ElhZfvuU.js";import"./PreviewCardPopup-BIi-Fvza.js";import"./use-group-length-CaOr7eob.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Ke={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
