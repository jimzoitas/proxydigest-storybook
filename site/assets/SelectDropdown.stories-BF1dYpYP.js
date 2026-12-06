import{j as m,r as d}from"./iframe-BvKG2hmr.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-BA0Cm662.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DhDba7G9.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-6O4bFs2y.js";import"./overlay-events-I-lTTOe5.js";import"./multi-search-select-a26b0nJg.js";import"./field-presentation-CgxxAyDD.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-_SWMZk9q.js";import"./slot-DLbtRy8Y.js";import"./useRender-1rHdIjrU.js";import"./useRenderElement-D3syHyt7.js";import"./Input-uqYMF4FH.js";import"./useIsoLayoutEffect-BYK1Xqk2.js";import"./useTimeout-Bz8Z_ki0.js";import"./useOnMount-BWrcHFFk.js";import"./useLabelableId-DhjpN7pt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CgG5Qfj8.js";import"./reason-parts-BLsju6ow.js";import"./useValueChanged-BZJCMJT2.js";import"./search-CijrY_0E.js";import"./createLucideIcon-7gZeaaV_.js";import"./popover-DIuiqp1P.js";/* empty css                 */import"./overlay-anchored-BWCz6oGM.js";import"./TooltipProvider-BD7NL93q.js";import"./ReactStore-BJA3loKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./FloatingRootStore-aY10jeDd.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./useAnimationFrame-DlNPZ51J.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D8PXNEVT.js";import"./store-CtHdYDeG.js";import"./useValueAsRef-Cr94Wo-c.js";import"./safePolygon-CvAX8Ztm.js";import"./useFocus-DdByACpW.js";import"./usePopupHandleStore-BNuX56hY.js";import"./FloatingPortalLite-GGq7c7sF.js";import"./usePositioner-BaKkcufY.js";import"./DirectionContext-CkVjLvmb.js";/* empty css                            */import"./PopoverPopup-BbnK6Pl2.js";import"./useButton-DxPmPj24.js";import"./useTriggerFocusGuards-Cbu_cTiR.js";import"./useOpenInteractionType-Cafj4Fjr.js";import"./inertValue-B6Fdz9wQ.js";import"./useTriggerSwitchTransition-Bn2IWFBN.js";import"./useAnchoredPopupScrollLock-CF9dSKpk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ElhZfvuU.js";import"./PreviewCardPopup-BIi-Fvza.js";import"./use-group-length-CaOr7eob.js";import"./ProxyLoader-CztnKvN4.js";import"./useTranslation-BP-9cncP.js";import"./Typography-B_qwXijk.js";import"./tooltip-pz2QGGBm.js";import"./x-Uo6zkctG.js";import"./chevron-down-DnhMIHfC.js";import"./check-CvVjNfhs.js";import"./DirectionProvider-DNRzDIcy.js";import"./chevron-up-CikN08A-.js";import"./SelectSeparator-DKBLtY6D.js";import"./ListboxSeparator-cz5NO0Or.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CzSlHXVu.js";import"./getPseudoElementBounds-DLPIJ6WC.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CutLY1e0.js";import"./CompositeList-BIpTzFzs.js";import"./useCompositeListItem-DcxQXzUs.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CYUdvA-k.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
