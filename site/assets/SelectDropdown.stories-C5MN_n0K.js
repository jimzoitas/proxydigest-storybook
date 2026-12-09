import{j as m,r as d}from"./iframe-D4jK_Ide.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BwsZdnRr.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CnQ7UAvU.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C6SsbCKM.js";import"./overlay-events-DZJLGts_.js";import"./multi-search-select-CHLxfHJi.js";import"./field-presentation-88_Lj6Vy.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-BoUTYFk5.js";import"./slot-BHwuTsj_.js";import"./useRender-DNGnlcYD.js";import"./useRenderElement-CPECTe_W.js";import"./Input-BRupvgWG.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./useTimeout-BeJPMpCg.js";import"./useOnMount-PmVZDST3.js";import"./useLabelableId-xbaD-QGo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BTTUuaf-.js";import"./reason-parts-rOH9-Obl.js";import"./useValueChanged-B9aXT9YU.js";import"./search-9RbMkLfl.js";import"./createLucideIcon-CmcOSHWI.js";import"./popover-OH7r_MTa.js";/* empty css                 */import"./overlay-anchored-C45GbKdK.js";import"./TooltipProvider-D8K78gWv.js";import"./ReactStore-DB_prrFS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_Uk1iwP.js";import"./with-selector-Cung-fQC.js";import"./FloatingRootStore-CMu_zZnP.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./useAnimationFrame-Cp4fywOS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCuDk_Hk.js";import"./store-CwGdtLsl.js";import"./useValueAsRef-Ahi_GGg2.js";import"./safePolygon-CEvCbsPG.js";import"./useFocus-BB4W12Wn.js";import"./usePopupHandleStore-enscazjF.js";import"./FloatingPortalLite-CjWN2fNV.js";import"./usePositioner-BL659ZPn.js";import"./DirectionContext-BiNc5iFf.js";/* empty css                            */import"./PopoverPopup-piapUX-Y.js";import"./useButton-DDev0ud-.js";import"./useTriggerFocusGuards-GHibZetv.js";import"./useOpenInteractionType-CbqgLbiZ.js";import"./inertValue-CHEhegMf.js";import"./useTriggerSwitchTransition-QhL6iKwI.js";import"./useAnchoredPopupScrollLock-FJf8dpzW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1XzV9c5.js";import"./PreviewCardPopup-wBcP5bQB.js";import"./use-group-length-DHckWCj0.js";import"./ProxyLoader-ClKpS0q_.js";import"./useTranslation-C9z_kKRN.js";import"./Typography-DmtEa66i.js";import"./tooltip-CsVd4cqs.js";import"./x-efTEeDUL.js";import"./chevron-down-CG1PU2Ar.js";import"./check-K-LOPUSG.js";import"./DirectionProvider-CtkGqzng.js";import"./chevron-up-CGHPUJom.js";import"./SelectSeparator-CuZOgFkv.js";import"./ListboxSeparator-DRJtKZgh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BHEFrPGS.js";import"./getPseudoElementBounds-nrR8LsrK.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Co8rKsux.js";import"./CompositeList-CcB-DHzp.js";import"./useCompositeListItem-DKtc7HrF.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dyc7rnfy.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
