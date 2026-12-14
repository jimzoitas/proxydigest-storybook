import{j as m,r as d}from"./iframe-jve9Pu0q.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BwyDwEqp.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DfrcWDGj.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CSmvNT-R.js";import"./overlay-events-GaC67qQs.js";import"./multi-search-select-BCzxeNGL.js";import"./field-presentation-CdJuTz3J.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CxZqPzs3.js";import"./slot-BSc4bHms.js";import"./useRender-CDs6biXw.js";import"./useRenderElement-BHqAHJjv.js";import"./Input-DrFG4Bf8.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./useTimeout-Dhkz-kFp.js";import"./useOnMount-BoXfpqZb.js";import"./useSetFieldFocused-CTAWoeSY.js";import"./useBaseUiId-BJYiMLHG.js";import"./reason-parts-Do_YNQBx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dc5u8lvz.js";import"./search-BuS1PNde.js";import"./createLucideIcon-Cj2Mynct.js";import"./popover-NKaGtqHk.js";/* empty css                 */import"./overlay-anchored-Bszo6j9S.js";import"./TooltipProvider-D6q1fI9o.js";import"./ReactStore-BCHqcUOL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DisDdoHF.js";import"./with-selector-CLO-AeN0.js";import"./FloatingRootStore-CijrHbog.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./useAnimationFrame-vrLphIRF.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CiOv9yrS.js";import"./store-Dty84b5r.js";import"./useValueAsRef-DAVg6rp-.js";import"./safePolygon-CQpRGe3N.js";import"./useFocus-BZ1_W_sC.js";import"./usePopupHandleStore-IapgAn3m.js";import"./FloatingPortalLite-Cjo-1t97.js";import"./usePositioner-CCNY3WPH.js";import"./DirectionContext-Dudq5Cuf.js";/* empty css                            */import"./PopoverPopup-Dim7S2UJ.js";import"./useButton-CwYGBINW.js";import"./useTriggerFocusGuards-DqBwBvBz.js";import"./useOpenInteractionType-Dxw2WJ0V.js";import"./inertValue-CR8WLlFh.js";import"./useTriggerSwitchTransition-C1Z8yMk_.js";import"./useAnchoredPopupScrollLock-0Oj-tybl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-PmCTvg9Z.js";import"./PreviewCardPopup-bKYoXd0F.js";import"./use-group-length-DYSJ5k4B.js";import"./ProxyLoader-D8AMYhTN.js";import"./useTranslation-DVKForU0.js";import"./Typography-CPPyUeP-.js";import"./tooltip-CQdl0IRI.js";import"./x-DDQa0fzY.js";import"./chevron-down-CymaWh6P.js";import"./check-3yK5wlgK.js";import"./DirectionProvider-BmHzrstc.js";import"./chevron-up-PQkqilWY.js";import"./SelectSeparator-D3pyVtB8.js";import"./ListboxSeparator-D01Jz_CN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-4nOObUje.js";import"./getPseudoElementBounds-BRqbsz38.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Czj8nxqZ.js";import"./CompositeList-M0WaDVyz.js";import"./useCompositeListItem-CcuCRzAL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CmNxrw7r.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
