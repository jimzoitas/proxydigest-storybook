import{j as i,r as m}from"./iframe-473M46_c.js";import{S as l,F as p}from"./single-choice-filter-jG7GtzJ2.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-4hLloTeE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Bi-156tg.js";import"./createLucideIcon-BWvRca_2.js";import"./AccordionPanel-tosQlFDD.js";import"./useControlled-DyTO4puS.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useRenderElement-D6w3pe3F.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./useBaseUiId-CHsVR87L.js";import"./reason-parts-Dn-mUsUm.js";import"./useCollapsiblePanel-Bf60O973.js";import"./useTransitionStatus-D7q-qPXt.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D-xbTA-D.js";import"./useValueAsRef-BTqmrD4b.js";import"./useOpenChangeComplete-Codd9COy.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C20_KlVT.js";import"./RadioGroup-tImCdPF_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./CompositeRoot-DPM-wUUf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CHLIBynv.js";import"./CompositeItem-m9y-GJSY.js";import"./useCompositeItem-Sag13okd.js";import"./FieldItemContext-u2fMRusZ.js";import"./useAriaLabelledBy-DjxMRHCj.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DupmZjRG.js";import"./radio-group-GF98R82T.js";/* empty css                 */import"./check-Dg74OEmH.js";import"./circle-BtgzajM4.js";import"./RadioIndicator-Deg-R4kR.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
