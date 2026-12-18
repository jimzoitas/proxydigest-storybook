import{j as m,r as d}from"./iframe-BpFKmz7z.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DEH1Gq32.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C4iZS3Sn.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D-XwoxmC.js";import"./overlay-events-D8lqNvd7.js";import"./multi-search-select-DpPCjfeu.js";import"./field-presentation-CpFBH26D.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-DsCWZW8h.js";import"./slot-B7BLI3ea.js";import"./useRender-Bjrjcuyc.js";import"./useRenderElement-BMpKdsTn.js";import"./Input-5I4eeKn2.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useTimeout-Ck53_DJh.js";import"./useOnMount-Mi5DRSMw.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./useBaseUiId-CBfEQRG-.js";import"./reason-parts-BymtMScj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-xSxq7zk2.js";import"./search-Bm2KxJZv.js";import"./createLucideIcon-BDbBdcHb.js";import"./popover-Df_mW_KB.js";/* empty css                 */import"./overlay-anchored-B1kGDO9O.js";import"./TooltipProvider-BxkHMMTL.js";import"./ReactStore-CA8wQtHp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useTransitionStatus-BbSL-QeV.js";import"./store-D2ezIuTN.js";import"./useValueAsRef-DYOmnyV6.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./usePopupHandleStore-DIryhsKI.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";/* empty css                            */import"./PopoverPopup-CCWtH6G-.js";import"./useButton-WPJiEmu4.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./inertValue-C2-LQu7N.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./PreviewCardPopup-DObOA8Gl.js";import"./use-group-length-CuOTZhAT.js";import"./ProxyLoader-CfAQWX17.js";import"./useTranslation-sizE0eQG.js";import"./Typography-Dmh2pF2-.js";import"./tooltip-JPUpreZn.js";import"./x-BtUMLwYv.js";import"./chevron-down-DgCYgmX1.js";import"./check-DPBHXsiY.js";import"./DirectionProvider-CDz_YnHT.js";import"./chevron-up-CiVv8m3h.js";import"./SelectSeparator-D2BjyITY.js";import"./ListboxSeparator-BkTflvYQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CCrBeDcV.js";import"./getPseudoElementBounds-CNVIyRTo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-h6hyJQaa.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B2iIpBre.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
