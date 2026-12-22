import{j as m,r as d}from"./iframe-BuBpzDvS.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DyOT5Mvx.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BQ-a2ZSD.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DddG5qq9.js";import"./overlay-events-DTFhvKZO.js";import"./multi-search-select-D_VZZfEW.js";import"./field-presentation-B3rbkxAm.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-B0yNO9KA.js";import"./slot-DSTO960Y.js";import"./useRender-Q6eYJPtB.js";import"./useRenderElement-C2WvAVnQ.js";import"./Input-ON56_uu5.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./useTimeout-AcloYaQt.js";import"./useOnMount-DKZVvW9H.js";import"./useSetFieldFocused-Bz4tzsm3.js";import"./useBaseUiId-Dimhuu4E.js";import"./reason-parts-D_7mQDEo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BbuOe7Cs.js";import"./search-CBzZVZIc.js";import"./createLucideIcon-BZ7_jfIq.js";import"./popover-DfPqAAyS.js";/* empty css                 */import"./overlay-anchored-Cc5PLj-n.js";import"./TooltipProvider-BSI4x0Q3.js";import"./ReactStore-N_lIcZ-s.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./useAnimationFrame-LQxPm92K.js";import"./useTransitionStatus-KCRSJOyL.js";import"./store-DVP3lozj.js";import"./useValueAsRef-D_JVqE7y.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";/* empty css                            */import"./PopoverPopup-CApspqaZ.js";import"./useButton-u-_sfZP0.js";import"./useTriggerFocusGuards-CHNcGK8P.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./inertValue-BC3MRRHz.js";import"./useTriggerSwitchTransition-Dp4upla0.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./PreviewCardPopup-CV2Dt-Cf.js";import"./use-group-length-Bd_xxf5e.js";import"./ProxyLoader-BQ8f9k3Y.js";import"./useTranslation-SsWX9DAo.js";import"./Typography-DjW-qTMN.js";import"./tooltip-BvzMNTW_.js";import"./x-Dli3MN0U.js";import"./chevron-down-YpppmUKn.js";import"./check-DWRWTvaz.js";import"./DirectionProvider-DGruJ1pt.js";import"./chevron-up-D7lTzfmn.js";import"./SelectSeparator-BHourHdW.js";import"./ListboxSeparator-B7N5P1QO.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C2tl1n--.js";import"./getPseudoElementBounds-ZxD7eV8c.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DShgZ3o2.js";import"./CompositeList-DinW2GWJ.js";import"./useCompositeListItem-CR6hG0ea.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DZ2AO_kB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
