import{j as e}from"./iframe-DqysyKgU.js";/* empty css                      */import{D as g}from"./DetailHeader-DKiIrLQp.js";import{D as m}from"./DetailSection-BwUZBoq1.js";import{D as v}from"./DetailTable-CX_R8RNA.js";import{K as h}from"./KeyValueList-uZh6SPSl.js";import{T as c}from"./Typography-Dd0dF5GL.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-BhN9tcEW.js";import"./useTranslation-BYiDQyBQ.js";import"./collapsible-Fz7e97om.js";import"./as-child-button-Dd2Lwn6L.js";import"./slot-CHVFU_GA.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./CollapsiblePanel-_wBk4eAz.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useCollapsiblePanel-CWzhUejd.js";import"./useControlled-CA6x0lJF.js";import"./useBaseUiId-B-N8Ci_0.js";import"./reason-parts-CL3gZYqn.js";import"./useTransitionStatus-B-y59qjF.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./useOnMount-DwVLf5U5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BCua0deO.js";import"./useValueAsRef-_OXW-Tp4.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CVLyGkpJ.js";import"./chevron-down-D7qYNtR9.js";import"./createLucideIcon-BmqEkrRq.js";import"./dot-CuPl9yZ4.js";import"./tooltip-DdIJwfLT.js";/* empty css                 */import"./overlay-anchored-C4TqI-_k.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BZschEh9.js";import"./ReactStore-CC-kT2WH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./FloatingRootStore-B4k8gGW5.js";import"./element-BwB3TpQJ.js";import"./store-Vi8CYh6Z.js";import"./safePolygon-DUCwM5bW.js";import"./useFocus-EzpTrmwv.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./FloatingPortalLite-CCshFx5h.js";import"./usePositioner-CB9gWms4.js";import"./DirectionContext-DjAW27GI.js";import"./overlay-events-tDrftSv-.js";/* empty css                            */import"./PopoverPopup-eNV1RYqS.js";import"./useTriggerFocusGuards-BXSfVxRo.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./useValueChanged-C79vUu3q.js";import"./inertValue-Boy5lLn7.js";import"./useTriggerSwitchTransition-D61enqoM.js";import"./useAnchoredPopupScrollLock-CwW1EIZ9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C098ft1g.js";import"./PreviewCardPopup-DK933nut.js";import"./use-group-length-C0yXfH8q.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Ke={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
