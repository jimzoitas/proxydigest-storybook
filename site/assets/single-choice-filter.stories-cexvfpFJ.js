import{j as i,r as m}from"./iframe-BrubTaL8.js";import{S as l,F as p}from"./single-choice-filter-DHtPkiGR.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-By5dcoVX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Dddocy1H.js";import"./createLucideIcon-Bu2x5cpl.js";import"./AccordionPanel-D9kIi_HT.js";import"./useControlled-Djm1dHNd.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./useRenderElement-CeePj39s.js";import"./CompositeList-Cc7TE_52.js";import"./useCompositeListItem-DBP0bstR.js";import"./useBaseUiId-HimflKzK.js";import"./reason-parts-C9jRm6d3.js";import"./useCollapsiblePanel-CMb_HF8B.js";import"./useTransitionStatus-DEyCjyk1.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useOnMount-Btkzxq5S.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DuJySYIr.js";import"./useValueAsRef-DbIyIU0g.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BaD7nFHk.js";import"./RadioGroup-BVz1r8_-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DKi_v96G.js";import"./CompositeRoot-nHwIv5zU.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Bz-5iaJO.js";import"./CompositeItem-BE9864se.js";import"./useCompositeItem-BtqDSF1V.js";import"./FieldItemContext-BoabDiDG.js";import"./useAriaLabelledBy-tJIILbh7.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BddzW3hZ.js";import"./radio-group-BB881KdW.js";/* empty css                 */import"./check-DMny3qXd.js";import"./circle-DWzTEMZO.js";import"./RadioIndicator-CxKRW4JT.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
