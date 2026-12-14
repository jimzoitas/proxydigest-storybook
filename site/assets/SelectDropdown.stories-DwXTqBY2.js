import{j as m,r as d}from"./iframe-0dJlRYZZ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DgeNPTY1.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DEgnFKLJ.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DT9ZGg5U.js";import"./overlay-events-CRfTX8N5.js";import"./multi-search-select-ltpde4Vl.js";import"./field-presentation-qE0Gn61q.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-DZ_q23lp.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./Input-Cj6TTo0z.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./useTimeout-9B4iuANR.js";import"./useOnMount-C0VX5Oeu.js";import"./useSetFieldFocused-u7vmTETK.js";import"./useBaseUiId-w07AeG6P.js";import"./reason-parts-Crp4-T2R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CcyQFOIq.js";import"./search-N5wS0TRa.js";import"./createLucideIcon-CVjIjz0e.js";import"./popover-DQWW4yHJ.js";/* empty css                 */import"./overlay-anchored-CF8e8Fag.js";import"./TooltipProvider-DFCcIL8q.js";import"./ReactStore-CQrjhIGv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./store-DEZ7v_so.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";/* empty css                            */import"./PopoverPopup-wQLt2AC3.js";import"./useButton-BrDcSRri.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useOpenInteractionType-BF_2Daej.js";import"./inertValue-CcvJbnC8.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./PreviewCardPopup-jKHlwRBj.js";import"./use-group-length-YL8oUfPm.js";import"./ProxyLoader-BaosKWAV.js";import"./useTranslation-Clinlfny.js";import"./Typography-c0lQMQ0x.js";import"./tooltip-BJBlljd3.js";import"./x-oZaE4Y8G.js";import"./chevron-down-yLPGzqYm.js";import"./check-CpS6JdUW.js";import"./DirectionProvider-CUee1vxc.js";import"./chevron-up-DNw-v6lc.js";import"./SelectSeparator-Byz3qsuC.js";import"./ListboxSeparator-B3n-bvvY.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DYIX7e2R.js";import"./getPseudoElementBounds-DEdVWD3L.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-7VK10n3U.js";import"./CompositeList-B9lrq-Xe.js";import"./useCompositeListItem-DE2ZZf3i.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C4JzXDn2.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
