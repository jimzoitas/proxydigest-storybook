import{j as m,r as d}from"./iframe-DQPk_lkD.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-uz6gKKqh.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BKkEnvZx.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DGl2fDNf.js";import"./overlay-events-pbEOfAz_.js";import"./multi-search-select-RWAAdA_v.js";import"./field-presentation-Dj2sTnJv.js";import"./numeric-defaults-DQKumqOc.js";import"./command-parts-jpmgnNQD.js";import"./slot-NfM7Djde.js";import"./useRender-BB06x5SA.js";import"./useRenderElement-LA8Pw3Xs.js";import"./Input-C0ORnEZ6.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useTimeout-D6J2Kv-f.js";import"./useOnMount-BQCHLa71.js";import"./useSetFieldFocused-CeH2DQiS.js";import"./useBaseUiId-CVbxfn8b.js";import"./reason-parts-t_QCZGwm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-yKvcCFmo.js";import"./search-DD17rdvF.js";import"./createLucideIcon-DXBZklMx.js";import"./popover-BEi5_wjA.js";/* empty css                 */import"./overlay-anchored-DnNqJ3ea.js";import"./TooltipProvider-XMekdRk-.js";import"./ReactStore-BgyXzVt2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./useAnimationFrame-3xBXWaCo.js";import"./useTransitionStatus-BOa8gnbI.js";import"./store-C0S67cU4.js";import"./useValueAsRef-CNGOocKC.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";/* empty css                            */import"./PopoverPopup-a1T87aMd.js";import"./useButton-DNfRZ6wq.js";import"./useTriggerFocusGuards-Bu7OX8Ns.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./inertValue-BnkV9ata.js";import"./useTriggerSwitchTransition-C5jR4iK-.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DzQ0tNVe.js";import"./PreviewCardPopup-B2GDveZX.js";import"./use-group-length-CTj3D5Fx.js";import"./ProxyLoader-tAMZG02J.js";import"./useTranslation-Br7TjGDZ.js";import"./Typography-BT-68HmQ.js";import"./tooltip-_ZBFTvIq.js";import"./x-CumqCwEc.js";import"./chevron-down-C6d-ws9T.js";import"./check-DL85SzBw.js";import"./DirectionProvider-D3PMhiX4.js";import"./chevron-up-CPsDF-lg.js";import"./SelectSeparator-qJEeoZaY.js";import"./ListboxSeparator-BAa-1bPb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DY8OgXOx.js";import"./getPseudoElementBounds-C-DZZDK_.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BGuVligr.js";import"./CompositeList-wzd7QQPg.js";import"./useCompositeListItem-DQz6fzwh.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CjPu6yrs.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
