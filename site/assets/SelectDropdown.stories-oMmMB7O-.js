import{j as m,r as d}from"./iframe-C9kyDLak.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C6aj4ejo.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DrsiR5cM.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BlwIw7Yq.js";import"./overlay-events-Dei4ihli.js";import"./multi-search-select-gZjZjmzi.js";import"./field-presentation-Cxx49MOv.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-CGV_y3RZ.js";import"./slot-Bi1snk5R.js";import"./useRender-CmXNS3QQ.js";import"./useRenderElement-BV_AmwIZ.js";import"./Input-RqC7Veft.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useTimeout-UlYdhenw.js";import"./useOnMount-C6c1ulyM.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./useBaseUiId-8DMnT8Xl.js";import"./reason-parts-wLgSaeYG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-SpsJ_4E-.js";import"./search-DtJEgoG1.js";import"./createLucideIcon-BILgxSsM.js";import"./popover-CNqECyZL.js";/* empty css                 */import"./overlay-anchored-up8ALpai.js";import"./TooltipProvider-BLACu6P5.js";import"./ReactStore-CelJSSQw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useTransitionStatus-cpNJ4szW.js";import"./store-B0yV-_UQ.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./usePopupHandleStore-BGYINiFi.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";/* empty css                            */import"./PopoverPopup-DFc8m11E.js";import"./useButton-CxKxErws.js";import"./useTriggerFocusGuards-Czh6Zh5T.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./inertValue-DU7XpTPs.js";import"./useTriggerSwitchTransition-CaK9Bj1R.js";import"./useAnchoredPopupScrollLock-DyNFOU0x.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BoQ_ZN3e.js";import"./PreviewCardPopup-w-6oTZuL.js";import"./use-group-length-BFQXtP6n.js";import"./ProxyLoader-YfQtuZdv.js";import"./useTranslation-D9te7d5W.js";import"./Typography-iXbVBUEl.js";import"./tooltip-BAy0_Fca.js";import"./x-BliQdbMT.js";import"./chevron-down-CJ6GU29a.js";import"./check-DUQEEa3X.js";import"./DirectionProvider-D7c3mwy-.js";import"./chevron-up-Bu2Lvk1k.js";import"./SelectSeparator-DnGHljgW.js";import"./ListboxSeparator-4rYNVjvd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cz2-l14n.js";import"./getPseudoElementBounds-BPRCkH4Q.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D5qTUUb0.js";import"./CompositeList-BHTb_unV.js";import"./useCompositeListItem-D9fwf8H6.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFlQV_uz.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
