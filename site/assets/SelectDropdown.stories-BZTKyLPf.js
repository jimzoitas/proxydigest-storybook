import{j as m,r as d}from"./iframe-BEV99J4v.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CRDMGkho.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CUrBJRi-.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D-1JhpNq.js";import"./overlay-events-DcuqQY3y.js";import"./multi-search-select-FjGVRDc1.js";import"./field-presentation-D53Ntr5s.js";import"./numeric-defaults-C8oNDY07.js";import"./command-parts-zZqDgonQ.js";import"./slot-BusFMuyG.js";import"./useRender-DFqHCebk.js";import"./useRenderElement-Be_yXVG8.js";import"./Input-BPCLy_2t.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useTimeout-D2ONoCO9.js";import"./useOnMount-C2YY0QZ-.js";import"./useSetFieldFocused-mvFcTfYD.js";import"./useBaseUiId-DyqorJSx.js";import"./reason-parts-Ce9NYsGn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-oxRkNTMh.js";import"./search-C3-Ag-yH.js";import"./createLucideIcon-QzCWdexp.js";import"./popover-4zi0oA6G.js";/* empty css                 */import"./overlay-anchored-BLdrE9oc.js";import"./TooltipProvider-Dte2vWLA.js";import"./ReactStore-DUyLkQic.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./useAnimationFrame-oxo6o4pR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./store-C7MASxrH.js";import"./useValueAsRef-DL8V_dig.js";import"./safePolygon-nTAshRTs.js";import"./useFocus-D_wZtVeV.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./FloatingPortalLite-479GUHgq.js";import"./usePositioner-DoUw1g4z.js";import"./DirectionContext-CHnL6KHd.js";/* empty css                            */import"./PopoverPopup-C0VQLwqE.js";import"./useButton-D1fECkXq.js";import"./useTriggerFocusGuards-CpvDoxa5.js";import"./useOpenInteractionType-srZaoaO_.js";import"./inertValue-OsdDr5n9.js";import"./useTriggerSwitchTransition-DXdyrfGg.js";import"./useAnchoredPopupScrollLock-BhEK8slF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CiUPw3Ca.js";import"./PreviewCardPopup-iYx3HY0p.js";import"./use-group-length-B6uudMDc.js";import"./ProxyLoader-U_jnCvGs.js";import"./useTranslation-BwECnAUZ.js";import"./Typography-zVAnCiZ4.js";import"./tooltip-BVfGs37b.js";import"./x-m3_QrNao.js";import"./chevron-down-CRw8F3lt.js";import"./check-CXdtwAyf.js";import"./DirectionProvider-PVr1Ja-c.js";import"./chevron-up-BUlmXmX9.js";import"./SelectSeparator-CmOENcnZ.js";import"./ListboxSeparator-gwjVSQqH.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DB9CvJjX.js";import"./getPseudoElementBounds-cFz6xPTr.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Cspjl3Fv.js";import"./CompositeList-CZovprCc.js";import"./useCompositeListItem-B6PVcBfB.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-n47nexwW.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
