import{j as m,r as d}from"./iframe-BljgErXe.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CaGD34Fm.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-ncrTcapU.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BkZP1O3P.js";import"./overlay-events-Dy8mSE4v.js";import"./multi-search-select-CFM3w7WD.js";import"./field-presentation-D9_Dm0QP.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-CUq5XPDz.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./Input-4UamKVAZ.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useTimeout-cNe1pqXy.js";import"./useOnMount-MLAoHHzd.js";import"./useSetFieldFocused-CfvVk19F.js";import"./useBaseUiId-oDVhQ6R-.js";import"./reason-parts-Dh5QZP53.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CiGSsfEr.js";import"./search-NyutnCUe.js";import"./createLucideIcon-_Y3dXDYw.js";import"./popover-CUG-O1_V.js";/* empty css                 */import"./overlay-anchored-BmuJBY3a.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./useValueAsRef-CsMSaZDi.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";/* empty css                            */import"./PopoverPopup-BAVXDrTh.js";import"./useButton-cA-lhAxu.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./inertValue-Do5_Jgz2.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./PreviewCardPopup-szYxXT8K.js";import"./use-group-length-DieNwlPN.js";import"./ProxyLoader-Bc3gJoNZ.js";import"./useTranslation-DOlUuXHz.js";import"./Typography-DOGDBvrC.js";import"./tooltip-DCmr5gLo.js";import"./x-BKkbvxHR.js";import"./chevron-down-IwH_yOCk.js";import"./check-CcMishvw.js";import"./DirectionProvider-B5k8zQy3.js";import"./chevron-up-BDevOpoi.js";import"./SelectSeparator-BUO0IBQB.js";import"./ListboxSeparator-CCPGFPlq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BIz0Uo1u.js";import"./getPseudoElementBounds-2xANQ2iO.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BduPiFtx.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Cf2GKXeI.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
