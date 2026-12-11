import{j as e}from"./iframe-Bh2O1w89.js";/* empty css                      */import{D as g}from"./DetailHeader-D6Dtvg18.js";import{D as m}from"./DetailSection-DDZF27Si.js";import{D as v}from"./DetailTable-CYpyBRYe.js";import{K as h}from"./KeyValueList-CVGONAbU.js";import{T as c}from"./Typography-CDmi1Yp3.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-CyobUkqA.js";import"./useTranslation-C5-Mih3P.js";import"./collapsible-DsyVeHmH.js";import"./as-child-button-BjZwN2IX.js";import"./slot-lwedfUwP.js";import"./useRender-fg4K0sho.js";import"./useRenderElement-Dnvfbt_9.js";import"./CollapsiblePanel-Daq25tgD.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useCollapsiblePanel-Divmx7BU.js";import"./useControlled-CW5y6WsV.js";import"./useBaseUiId-CWj62lck.js";import"./reason-parts-BD20FX2d.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useAnimationFrame-DYP9xRPL.js";import"./useOnMount-1PPtN531.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CH00F4E0.js";import"./useValueAsRef-DFM8tvXY.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BuKQ89sR.js";import"./chevron-down-BW1UqFwo.js";import"./createLucideIcon-CgQKyCtd.js";import"./dot-V4kncpX8.js";import"./tooltip-CcvIy1f5.js";/* empty css                 */import"./overlay-anchored-BMxeJpom.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-CBcjD21v.js";import"./ReactStore-BHlkIcrZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./FloatingRootStore-KU3ADvst.js";import"./element-BwB3TpQJ.js";import"./store-E_z9qDna.js";import"./safePolygon-CSz-cwv5.js";import"./useFocus-B2BP7gzM.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./FloatingPortalLite-CGRxBFFi.js";import"./usePositioner-BmAn400p.js";import"./DirectionContext-DT8lMqOG.js";import"./overlay-events-BSP1W_aF.js";/* empty css                            */import"./PopoverPopup-C7Mv18dB.js";import"./useTriggerFocusGuards-D6ByPzX4.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./useValueChanged-BjnZnRMI.js";import"./inertValue-BPBOGTVX.js";import"./useTriggerSwitchTransition-D2AK9JLr.js";import"./useAnchoredPopupScrollLock-6HAlMoWJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n0oyml1Y.js";import"./PreviewCardPopup-DMUcufyu.js";import"./use-group-length-CLKPkR6c.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Ke={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
