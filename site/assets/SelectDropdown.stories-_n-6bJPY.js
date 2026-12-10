import{j as m,r as d}from"./iframe-CZds3Nmi.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-FZSD7EJ8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BxSj-HW3.js";import"./index-Yx03HwZS.js";import"./index-7gctNrpS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-j1dxN0Ln.js";import"./overlay-events-BIJsuPrO.js";import"./multi-search-select-BRZyIrR3.js";import"./field-presentation-CAs9JLuu.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-ekilCrpu.js";import"./slot-CVsUtpYh.js";import"./useRender-DtLzkPl8.js";import"./useRenderElement-Jiz1Mf5I.js";import"./Input-SUcxm2EO.js";import"./useIsoLayoutEffect-BhTIgTBg.js";import"./useTimeout-CLF3jNTG.js";import"./useOnMount-CbgvP3Rv.js";import"./useLabelableId-BlNuCMBL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-ZC-g1mXn.js";import"./reason-parts-BFZUuxTB.js";import"./useValueChanged-Bvi2gPdp.js";import"./search-CFAPcZ3M.js";import"./createLucideIcon-CVhTqvCJ.js";import"./popover-COGph6Yj.js";/* empty css                 */import"./overlay-anchored-JvoeBjdK.js";import"./TooltipProvider-B-pXZmnD.js";import"./ReactStore-BVywXH8U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BbsqaKwS.js";import"./with-selector-DTTVwsTJ.js";import"./FloatingRootStore-Coc4uIp-.js";import"./useOpenChangeComplete-mJ9JcUhe.js";import"./useAnimationFrame-C_qjIHVs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQz3z_De.js";import"./store-icwAWSKJ.js";import"./useValueAsRef-DzSGV2oH.js";import"./safePolygon-Bi-XJJUp.js";import"./useFocus-Dg05HE8u.js";import"./usePopupHandleStore-CLtmOETF.js";import"./FloatingPortalLite-Z4J61CRh.js";import"./usePositioner-DnyrscyJ.js";import"./DirectionContext-DQuLeaxx.js";/* empty css                            */import"./PopoverPopup-DDsKR7_a.js";import"./useButton-y_CIMUVP.js";import"./useTriggerFocusGuards-CuSGCOr2.js";import"./useOpenInteractionType-2BepROVC.js";import"./inertValue-BHuO2a7w.js";import"./useTriggerSwitchTransition-CDIF7Z9J.js";import"./useAnchoredPopupScrollLock-B3AXuoSD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C761ChHx.js";import"./PreviewCardPopup-BLBJLh7b.js";import"./use-group-length-ClqFqFmJ.js";import"./ProxyLoader-CsJUIA04.js";import"./useTranslation-nIrfXbQD.js";import"./Typography-526lBi2T.js";import"./tooltip-C7fpq0Ob.js";import"./x-DUdrxZxA.js";import"./chevron-down-CViTozuN.js";import"./check-rb3aQ8fh.js";import"./DirectionProvider-Bzqx-Q-w.js";import"./chevron-up-f_A8cQ51.js";import"./SelectSeparator-DDXuUors.js";import"./ListboxSeparator-Dy88WwXV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DV7XlJyX.js";import"./getPseudoElementBounds-BteHYa_q.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DUeuViup.js";import"./CompositeList-DRBvFZvJ.js";import"./useCompositeListItem-Dj_0uO-x.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BkIF-cUw.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
