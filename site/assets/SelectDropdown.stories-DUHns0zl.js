import{j as m,r as d}from"./iframe-BsAl6Sa_.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-LXCi0zxg.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CuZFzpZh.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-QwwPKF6W.js";import"./overlay-events-BvV6MZf3.js";import"./multi-search-select-CbmBxZvK.js";import"./field-presentation-B2VHsrG3.js";import"./numeric-defaults-BaDIK_fA.js";import"./command-parts-CUsGM5bQ.js";import"./slot-s0FdWE8w.js";import"./useRender-LQO7Jkv8.js";import"./useRenderElement-gHkvd7fG.js";import"./Input-CN2GkIu1.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useTimeout-C1qVtmOK.js";import"./useOnMount-DYUkjYsl.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useBaseUiId-0TWKCUhR.js";import"./reason-parts-DqKsdC5t.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-2gSlFyzD.js";import"./search-C9T-S8DA.js";import"./createLucideIcon-EFLhlGgX.js";import"./popover-C-Z2KHYL.js";/* empty css                 */import"./overlay-anchored-BVqjLGo7.js";import"./TooltipProvider-DRcbEASK.js";import"./ReactStore-DQDyePqS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useAnimationFrame-gSJXAqu9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./store-SMXkMIgy.js";import"./useValueAsRef-DSRaxZ7I.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";/* empty css                            */import"./PopoverPopup-C_Hr_li4.js";import"./useButton-x1zgUIn0.js";import"./useTriggerFocusGuards-BnDrDD1L.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./inertValue-BuS5X-bJ.js";import"./useTriggerSwitchTransition-B8r0yCUU.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-meGvh2jV.js";import"./PreviewCardPopup-Dgl_WvQy.js";import"./use-group-length-BOdTKn4A.js";import"./ProxyLoader-cF0vM6Xd.js";import"./useTranslation-C4sXb2kR.js";import"./Typography-Hg8jaks1.js";import"./tooltip-CVskSX3p.js";import"./x-BX3e9e0i.js";import"./chevron-down-BMkjelGs.js";import"./check-04HTCRAw.js";import"./DirectionProvider-B0hsbB_e.js";import"./chevron-up-D_Ugbhui.js";import"./SelectSeparator-dZdVtttz.js";import"./ListboxSeparator-oWZY-59H.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-rr0lp921.js";import"./getPseudoElementBounds-uO4QQEfo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-6Z4259V1.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFCd93FU.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
