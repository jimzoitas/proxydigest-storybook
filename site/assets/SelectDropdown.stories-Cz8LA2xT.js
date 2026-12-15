import{j as m,r as d}from"./iframe-CABWBNJJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BP9doEvq.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BiwSJSDG.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BNuOYrUJ.js";import"./overlay-events-BA1i3sO6.js";import"./multi-search-select-BihLpUJh.js";import"./field-presentation-S3zlbwuX.js";import"./numeric-defaults-BeRM348_.js";import"./command-parts-DPlxiYbm.js";import"./slot-B2ruP9xr.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./Input-CJ0L2qCt.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./useTimeout-ConwCPK_.js";import"./useOnMount-BKDzpr95.js";import"./useSetFieldFocused-DPIjTTny.js";import"./useBaseUiId-CL3npbao.js";import"./reason-parts-2RxhZprM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-cvcAyhTZ.js";import"./search-CejUWZLN.js";import"./createLucideIcon-nHkx2WRH.js";import"./popover-6GBzAmyG.js";/* empty css                 */import"./overlay-anchored-EosJ39G6.js";import"./TooltipProvider-azsvAueC.js";import"./ReactStore-ayxdL-Ve.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./useAnimationFrame-D3a1iALx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./store-B37ooUgI.js";import"./useValueAsRef-Cu0fAGb3.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";/* empty css                            */import"./PopoverPopup-Ca_bpIpy.js";import"./useButton-Cb1o8_Us.js";import"./useTriggerFocusGuards-Bsup6K4y.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./inertValue-BMJ9cE67.js";import"./useTriggerSwitchTransition-J7ddkVaA.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCePEJgz.js";import"./PreviewCardPopup-DTdCbkwW.js";import"./use-group-length-B94Y-UJ8.js";import"./ProxyLoader--E3I_UAh.js";import"./useTranslation-C9Jk6SVR.js";import"./Typography-B8m1368R.js";import"./tooltip-DTJ5Wh-k.js";import"./x-nUUN07Bz.js";import"./chevron-down-0ZtTINus.js";import"./check-CgVadAqs.js";import"./DirectionProvider-wWiopncB.js";import"./chevron-up-CHuDpPvB.js";import"./SelectSeparator-DmyZE-hv.js";import"./ListboxSeparator-Dwqr4rSY.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwOZYndq.js";import"./getPseudoElementBounds-Bzm1CwWo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CvOPJDhb.js";import"./CompositeList-BAx2XzDQ.js";import"./useCompositeListItem-C8wpJpyt.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DmrMTcBo.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
