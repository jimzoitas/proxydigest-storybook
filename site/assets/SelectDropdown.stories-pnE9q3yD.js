import{j as m,r as d}from"./iframe-Ya_vcUmk.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BtxvZuIa.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-ChEhsq3M.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BzRLObsk.js";import"./overlay-events-CFBoShue.js";import"./multi-search-select-9mOl41iR.js";import"./field-presentation-B8phjKkv.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-B4wczQW7.js";import"./slot-Buh2YKil.js";import"./useRender-C3DGzulm.js";import"./useRenderElement-C-I9Z3tt.js";import"./Input-Ch6pGh96.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useTimeout-DM3I7ecW.js";import"./useOnMount-UicvDORD.js";import"./useSetFieldFocused-CYfzegrP.js";import"./useBaseUiId-DGLyPiXd.js";import"./reason-parts-DOEiWc_O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C7Se2VIl.js";import"./search-REDxTarX.js";import"./createLucideIcon-CWjHGvYt.js";import"./popover-B0ZZDfZa.js";/* empty css                 */import"./overlay-anchored-D87Y21OH.js";import"./TooltipProvider-MeZ-ae_L.js";import"./ReactStore-BhpIo3Sj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useTransitionStatus-DfuGUkj1.js";import"./store-BC6xTmIc.js";import"./useValueAsRef-DeD2djN5.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";/* empty css                            */import"./PopoverPopup-2j-B1yfz.js";import"./useButton-Dv6u1Fp5.js";import"./useTriggerFocusGuards-0eYP0kIL.js";import"./useOpenInteractionType-Dy7ksfAG.js";import"./inertValue-Di45DeCM.js";import"./useTriggerSwitchTransition-Cu68QrPu.js";import"./useAnchoredPopupScrollLock-_sfnpePu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CtCiQsvF.js";import"./PreviewCardPopup-DiAREfgU.js";import"./use-group-length-BwVPmBzu.js";import"./ProxyLoader-_mGoryeE.js";import"./useTranslation-D5mGDwTN.js";import"./Typography-BaoWkzCP.js";import"./tooltip-CZV4RVLH.js";import"./x-DCJ-rKAN.js";import"./chevron-down-BYftz_Z2.js";import"./check-BKUvds_7.js";import"./DirectionProvider-DV-Rq0DI.js";import"./chevron-up-BSawexMU.js";import"./SelectSeparator-CTf51WXq.js";import"./ListboxSeparator-DGG4zcHJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gj7gPGmG.js";import"./getPseudoElementBounds-Dsfgr3Gs.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DHCcivNU.js";import"./CompositeList-DgrlcO6l.js";import"./useCompositeListItem-71jBQTDg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Vq9yr-N3.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
