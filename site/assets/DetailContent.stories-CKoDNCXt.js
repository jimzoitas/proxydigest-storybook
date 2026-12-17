import{j as e}from"./iframe-kaZhZ5kv.js";/* empty css                      */import{D as g}from"./DetailHeader-C9yIRQ_C.js";import{D as m}from"./DetailSection-DAce_ILK.js";import{D as v}from"./DetailTable-BRHBGT9y.js";import{K as h}from"./KeyValueList-Rk3_J6RV.js";import{T as c}from"./Typography-B23AT_Xx.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-BZXxXuaW.js";import"./useTranslation-FfabEu5S.js";import"./collapsible-Cn2CXGdb.js";import"./as-child-button-BpnISe3u.js";import"./slot-7rVgp6SF.js";import"./useRender-B8p5yt7V.js";import"./useRenderElement-CSKvWshP.js";import"./CollapsiblePanel-Bkz6Pd8u.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./useCollapsiblePanel-YICf2lZe.js";import"./useControlled-rBQP8T81.js";import"./useBaseUiId-DrzR6nNk.js";import"./reason-parts-Cm2WIaOq.js";import"./useTransitionStatus-C45S3bye.js";import"./useAnimationFrame-DQgg7rGz.js";import"./useOnMount-D5XuR2U_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B_Q0RS63.js";import"./useValueAsRef-BA5wy_DM.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-YAJ49N8-.js";import"./chevron-down-BfdS_nPo.js";import"./createLucideIcon-DVygHP9j.js";import"./dot-B-FFR3_G.js";import"./tooltip-BG03vBcB.js";/* empty css                 */import"./overlay-anchored-CTikkWYl.js";import"./numeric-defaults-C-yACbsU.js";import"./TooltipProvider-BiQ3_0W0.js";import"./ReactStore-Cmes05aP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./FloatingRootStore-BeKZlcvr.js";import"./store-D0kUV3qM.js";import"./safePolygon-Zp5Vbfbr.js";import"./useFocus-B0le0Bf-.js";import"./usePopupHandleStore-Q633bILy.js";import"./FloatingPortalLite-ofUyJKYf.js";import"./usePositioner-CSieijFO.js";import"./DirectionContext-CC6y-viV.js";import"./overlay-events-uTTJX4RI.js";/* empty css                            */import"./PopoverPopup-D7XGalDH.js";import"./useTriggerFocusGuards-DZaJqIJV.js";import"./useOpenInteractionType-ClX69CMY.js";import"./useValueChanged-CNQ9MUsP.js";import"./inertValue-BadOCdgS.js";import"./useTriggerSwitchTransition-BcfqXweE.js";import"./useAnchoredPopupScrollLock-fLUprwce.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BT8lbxBl.js";import"./PreviewCardPopup-CnKQOM38.js";import"./use-group-length-Bm9pidVs.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Pe={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
