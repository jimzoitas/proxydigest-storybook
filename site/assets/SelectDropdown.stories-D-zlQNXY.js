import{j as m,r as d}from"./iframe-3L7_7LHR.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DiocAu9Z.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-mGJOZfhf.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-qO3U-90n.js";import"./overlay-events-BstHzKGe.js";import"./multi-search-select-L863jo2U.js";import"./field-presentation-lXAW0bZY.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-Dts9kmvx.js";import"./slot-B16I6h2q.js";import"./useRender-BVWh1EBI.js";import"./useRenderElement-1Ny6Hd-v.js";import"./Input-BULdRLnB.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useTimeout-f6eFu8_n.js";import"./useOnMount-y89t_ybK.js";import"./useSetFieldFocused-DSeuu2b4.js";import"./useBaseUiId-CihZpSfI.js";import"./reason-parts-D2VQPsGt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-t8MA0xVe.js";import"./search-Dfga0H9O.js";import"./createLucideIcon-CPNlauE0.js";import"./popover-BrB2VuDz.js";/* empty css                 */import"./overlay-anchored-Isu_l5Pa.js";import"./TooltipProvider-BoV9AYA5.js";import"./ReactStore-Br5CSTVY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useTransitionStatus-BLBj3FMS.js";import"./store-D6aVZDpV.js";import"./useValueAsRef-ClI5Jyq8.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./usePopupHandleStore-b1wJatGi.js";import"./FloatingPortalLite-w8f24ki7.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";/* empty css                            */import"./PopoverPopup-C8rob1Ey.js";import"./useButton-BYFWDpSg.js";import"./useTriggerFocusGuards-D6b_PmyJ.js";import"./useOpenInteractionType-iJk4jckL.js";import"./inertValue-Cw-4psnB.js";import"./useTriggerSwitchTransition-Cfa_oIa0.js";import"./useAnchoredPopupScrollLock-BMbTJaFO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BGfDhCuK.js";import"./PreviewCardPopup-1Xfj2Sl0.js";import"./use-group-length-BshQDwMY.js";import"./ProxyLoader-LEtMLj-B.js";import"./useTranslation-DUXJ8vls.js";import"./Typography-Bs07o5Hy.js";import"./tooltip-iUts3Ufc.js";import"./x-yh6IsHGE.js";import"./chevron-down-BwNs3yZR.js";import"./check-bTPhc19-.js";import"./DirectionProvider-DsEVd7v5.js";import"./chevron-up-CzkL9Vvz.js";import"./SelectSeparator-Dod7Ud0n.js";import"./ListboxSeparator-6oDKkro0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-EFtJqViH.js";import"./getPseudoElementBounds-BqYb13q7.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-6erBlKOQ.js";import"./CompositeList-D3dR2NWp.js";import"./useCompositeListItem-DY3PREaK.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DaFmeR5G.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
