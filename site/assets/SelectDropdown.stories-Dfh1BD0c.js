import{j as m,r as d}from"./iframe-C8-gJaEX.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C1mdtAGT.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-rlg4l-6A.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-4wSTbuLs.js";import"./overlay-events-BlPyVoTv.js";import"./multi-search-select-Be36-7pd.js";import"./field-presentation-CzG5XUt6.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-Cnn-asKB.js";import"./slot-G-Gwi5RP.js";import"./useRender-DjXjySLk.js";import"./useRenderElement-B1a987xY.js";import"./Input-Cqre5sHM.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useTimeout-x_5MXzUm.js";import"./useOnMount-DbkGkVlj.js";import"./useSetFieldFocused-C2LDFymF.js";import"./useBaseUiId-DoaJYOxc.js";import"./reason-parts-DGgv2k_x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8rstfQA.js";import"./search-DvhoEhN3.js";import"./createLucideIcon-8jEwiKCC.js";import"./popover-yRHIzO1c.js";/* empty css                 */import"./overlay-anchored-DD8oGP7V.js";import"./TooltipProvider-C5IA-PWR.js";import"./ReactStore-DVQ3BbnG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-igc8mYTs.js";import"./store-DnEWBaYv.js";import"./useValueAsRef-Br9c4tah.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./usePopupHandleStore-COrpx1j8.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";/* empty css                            */import"./PopoverPopup-DeC5YzAm.js";import"./useButton-B-Jk93wF.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./inertValue-CKBTbzpn.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DQ-76esz.js";import"./PreviewCardPopup-9gzQCIV2.js";import"./use-group-length-CQ6LVuU9.js";import"./ProxyLoader-8rreV0-Z.js";import"./useTranslation-HCiDiT2d.js";import"./Typography-DVHV6hrn.js";import"./tooltip-BDSU7Sf2.js";import"./x-CYfA23tJ.js";import"./chevron-down-B6cFB8Ga.js";import"./check-BJrQ-w9e.js";import"./DirectionProvider-B2Bvv5dH.js";import"./chevron-up-B5XKQsPD.js";import"./SelectSeparator-Bx_-nm2y.js";import"./ListboxSeparator-C5tNOIiv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B2KuxWTF.js";import"./getPseudoElementBounds-BoAy3FU5.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D_j_Gbim.js";import"./CompositeList-DsqYwirn.js";import"./useCompositeListItem-B62vAZ1N.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DJSsM5Uv.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
