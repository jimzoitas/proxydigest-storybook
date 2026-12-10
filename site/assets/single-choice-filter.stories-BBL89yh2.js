import{j as i,r as m}from"./iframe-CdpVN9wH.js";import{S as l,F as p}from"./single-choice-filter-CG5V-VdC.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DlWrWzmb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DwJ2gbCu.js";import"./createLucideIcon-Bx4kiNr9.js";import"./AccordionPanel-BR8WaxH5.js";import"./useControlled-CEKJdWer.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useRenderElement-DBh3SJYf.js";import"./CompositeList-aa20UpiI.js";import"./useCompositeListItem-BVsp4Fzc.js";import"./useBaseUiId-C5fFcxg3.js";import"./reason-parts-DttQ9hEZ.js";import"./useCollapsiblePanel-BWSi5nXl.js";import"./useTransitionStatus-DHSE8NxT.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C1EDdKq2.js";import"./useValueAsRef-BSIW5xxb.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Z0J-omoZ.js";import"./RadioIndicator-BH89VbvQ.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-B7iEcCSb.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-HpO7snNv.js";import"./useLabelableId-BsncNcIY.js";import"./useValueChanged-Cz6Ylfos.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-Bww5R-BZ.js";import"./useCompositeItem-dAgTLKyW.js";import"./FieldItemContext-Of2X4ou3.js";import"./useAriaLabelledBy-Bap9fEYG.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-D6KZ6CHg.js";/* empty css                 */import"./check-Dy5TuOf6.js";import"./circle-CytnvUG3.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
