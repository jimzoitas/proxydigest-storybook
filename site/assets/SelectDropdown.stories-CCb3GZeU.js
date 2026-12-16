import{j as m,r as d}from"./iframe-FUMz6OG1.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BPkYCh2P.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bv2dQCyd.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DRI-eByv.js";import"./overlay-events-NERjO7DB.js";import"./multi-search-select-BNjZDs5Z.js";import"./field-presentation-BO9-Icq_.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CWFqwa7A.js";import"./slot-B9U5gU9m.js";import"./useRender-Bdl8YDFg.js";import"./useRenderElement-BjAF7kKr.js";import"./Input-G_SFSwia.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useTimeout-Bq7S0BSF.js";import"./useOnMount-DUvEehdB.js";import"./useSetFieldFocused-CG4P0Zmf.js";import"./useBaseUiId-C6fi_R8g.js";import"./reason-parts-DdtDrN12.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CmzciZTt.js";import"./search-DR2bQqqs.js";import"./createLucideIcon-DuD5w5Tt.js";import"./popover-BF_gmVrp.js";/* empty css                 */import"./overlay-anchored-BkWzyNTK.js";import"./TooltipProvider-Do4HHi6x.js";import"./ReactStore-DX-rIyff.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./store-DT3L07VD.js";import"./useValueAsRef-C57qdzJ0.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";/* empty css                            */import"./PopoverPopup-C5nbjXCJ.js";import"./useButton-BstOWMYH.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./inertValue-D1kwPKlQ.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./PreviewCardPopup-vXcT74p1.js";import"./use-group-length-CvYB5Qyl.js";import"./ProxyLoader-CaTx_7rE.js";import"./useTranslation-BaubqwPe.js";import"./Typography-CSCWG9O7.js";import"./tooltip-BNkuTbKv.js";import"./x-UTRApfpW.js";import"./chevron-down-H5yctXqP.js";import"./check-C2byhCtU.js";import"./DirectionProvider-0ee7grcz.js";import"./chevron-up-Cw3Sr6TC.js";import"./SelectSeparator-u-9n2UkQ.js";import"./ListboxSeparator-DYwMDHGw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BslP20PA.js";import"./getPseudoElementBounds-LkP7PWDo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DYnRwaj4.js";import"./CompositeList-flp5bIzd.js";import"./useCompositeListItem-BLwomapp.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BbvpM1xl.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
