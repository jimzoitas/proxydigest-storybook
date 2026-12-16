import{j as m,r as d}from"./iframe-Cm8XDXTZ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DbHavmHV.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-rgiJ7XMs.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B8etv9of.js";import"./overlay-events-c7RA8HHn.js";import"./multi-search-select-9CkcmwQl.js";import"./field-presentation-DBMYzp1I.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CiIzyBGz.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./Input-C-5sJww_.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useTimeout-BlAYcMUM.js";import"./useOnMount-B8gkOYIQ.js";import"./useSetFieldFocused-BB4TMaGU.js";import"./useBaseUiId-Bf3Ir72F.js";import"./reason-parts-D2rMawbO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-7c5gkoeD.js";import"./search-LCfeuzGw.js";import"./createLucideIcon-By-PM0Zb.js";import"./popover-o53JHfw9.js";/* empty css                 */import"./overlay-anchored-HErYarpx.js";import"./TooltipProvider-Debrp998.js";import"./ReactStore-Cx6cpOQ0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useAnimationFrame-XHleqANX.js";import"./useTransitionStatus-BcVNt6sM.js";import"./store-CJZtUkBm.js";import"./useValueAsRef-B29S8KL-.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";/* empty css                            */import"./PopoverPopup-C7liE7Qh.js";import"./useButton-C-4nx-XH.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./useOpenInteractionType-COu2JRzR.js";import"./inertValue-DY2d2EZi.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./PreviewCardPopup-7AP-LYg3.js";import"./use-group-length-BPX66G11.js";import"./ProxyLoader-DC9eqJXj.js";import"./useTranslation-CekVV8LK.js";import"./Typography-DRthuwwb.js";import"./tooltip-Da9bHV03.js";import"./x-KsEJq6Q_.js";import"./chevron-down-CsCQpVUg.js";import"./check-D9QzpFJh.js";import"./DirectionProvider-C2ayjL8j.js";import"./chevron-up-D-CBW7F-.js";import"./SelectSeparator-DyGHfio8.js";import"./ListboxSeparator-DVL4NOCu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwcymcCd.js";import"./getPseudoElementBounds-B1O6gj5y.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-AxT43tS3.js";import"./CompositeList-D2LZTSBu.js";import"./useCompositeListItem-CIyro01p.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-fjwIIbvz.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
