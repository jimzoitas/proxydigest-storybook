import{j as i,r as m}from"./iframe-CCD7yW7m.js";import{S as l,F as p}from"./single-choice-filter-Cddp_eyp.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DBNSTw8U.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DHG3gavN.js";import"./createLucideIcon-o2Gsw-4W.js";import"./AccordionPanel-DwjbCarG.js";import"./useControlled-0Aobam8_.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./CompositeList-_0wN4VEJ.js";import"./useCompositeListItem-y6t22nN-.js";import"./useBaseUiId-CTilaqLr.js";import"./reason-parts-DLl43Bcy.js";import"./useCollapsiblePanel-D9UzLM_b.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CaNRHT8j.js";import"./useValueAsRef-wovJ5DUe.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-OgavLgYL.js";import"./RadioGroup-DGBdRsKy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-ETXecELd.js";import"./CompositeRoot-CdtyDcN9.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CdhVRKwb.js";import"./CompositeItem-DBL3xski.js";import"./useCompositeItem-B49503K3.js";import"./FieldItemContext-p2gHCUFV.js";import"./useAriaLabelledBy-CbekKR1c.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Derkazf3.js";import"./radio-group-BfpQAIPF.js";/* empty css                 */import"./check-ICDU9aq8.js";import"./circle-CCX-3Bo3.js";import"./RadioIndicator-CA-BKsXH.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
