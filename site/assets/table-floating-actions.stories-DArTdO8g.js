import{j as e,i as s,r as B}from"./iframe-n_ScVHF3.js";/* empty css                      */import{T as C,u as j}from"./provider-_Uhva1DL.js";import{a as t,D}from"./table-floating-actions-BndT-tzC.js";import{D as n}from"./download-CCUMec0t.js";import{T as y}from"./trash-2-zdpyP2k3.js";import{C as w}from"./copy-CIo30ir3.js";import{X as S}from"./x-BSDMqESt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CuA--7-F.js";import"./index-DRlY9EGU.js";import"./helpers-C3_m0RJX.js";import"./numeric-defaults-Da8AK_45.js";import"./pagination-defaults-C2n2DB6-.js";import"./resolved-token-value-FJX-5wiF.js";import"./button-BV0-3Q2I.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-4DYAcWoG.js";import"./useRender-BZ3-OvAK.js";import"./useRenderElement-C7hcBxpO.js";import"./Indicator-B7FwMLOQ.js";import"./cn-a2cGjBH1.js";import"./Button-DuZvbNUZ.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BMU5EpOp.js";import"./createLucideIcon-D1HmzuNl.js";import"./tooltip-BcytRwcL.js";/* empty css                 */import"./overlay-anchored-C9ZL9W_n.js";import"./TooltipProvider-ygT3PXNb.js";import"./ReactStore-Emwdxf2x.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CNCo8mYi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useOnMount-Cw4jf3FR.js";import"./useTimeout-BBcPGpJf.js";import"./useTransitionStatus-q_lChy1m.js";import"./store-C-uiUAqD.js";import"./useValueAsRef-HRq-obav.js";import"./useBaseUiId-Dpnpus15.js";import"./safePolygon-BPzDueYI.js";import"./useFocus-B-_Q8PL8.js";import"./usePopupHandleStore-Dj-ePxuT.js";import"./FloatingPortalLite-CJu7IfXl.js";import"./usePositioner-BcXTW_Yl.js";import"./DirectionContext-IP5nSCl9.js";import"./as-child-button-NOib7ehm.js";import"./overlay-events-dstkmn7W.js";/* empty css                            */import"./PopoverPopup-C5EJwWEh.js";import"./useTriggerFocusGuards-qEAvnnB7.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./useValueChanged-BKYJljo9.js";import"./inertValue-BMQK3D6v.js";import"./useTriggerSwitchTransition-D8DVCOUO.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNFrXcR5.js";import"./PreviewCardPopup-CEy6Vk43.js";import"./use-group-length-COr15W1t.js";import"./proxy-m9b9NpeF.js";import"./loader-CBEC41B8.js";const{fn:r}=__STORYBOOK_MODULE_TEST__,v=[{id:"prod-1",name:"Oat barista blend",description:"Foamable oat drink for coffee bars",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1},{id:"prod-2",name:"Protein granola",description:"High protein clusters with pea crisps",createdAt:"2026-01-20T14:45:00Z",updatedAt:"2026-02-11T16:30:00Z",createdBy:"Alex Storybook",tenantId:1},{id:"prod-3",name:"Cashew cream cheese",description:"Cultured cashew spread",createdAt:"2025-12-02T09:00:00Z",updatedAt:"2026-01-05T11:20:00Z",createdBy:"Alex Storybook",tenantId:1}],k=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function z({ids:o}){const{table:a}=j();return B.useEffect(()=>{a.setRowSelection(Object.fromEntries(o.map(T=>[T,!0])))},[a,o]),null}function x(){const{table:o}=j(),a=o.getFilteredSelectedRowModel().rows.length;return e.jsxs("div",{className:"pf-story-data-grid-table-floating-actions-action-trigger",children:[s.t("common:table.floatingActions.selected",{count:a}),e.jsx("button",{type:"button",onClick:()=>o.resetRowSelection(),className:"pf-story-data-grid-table-floating-actions-action-dismiss",title:s.t("common:table.floatingActions.deselectAll"),children:e.jsx(S,{className:"pf-story-icon"})})]})}function i({selectedIds:o=[],children:a,...T}){return e.jsxs(C,{data:v,columns:k,isLoading:!1,isCheckboxVisible:!0,isPaginationVisible:!1,children:[e.jsx(z,{ids:o}),e.jsx("p",{className:"pf-story-note",children:"The bar is portalled to document.body and fixed at the bottom centre of the viewport. Press Escape to clear the selection."}),e.jsx(D,{...T,children:a})]})}const $e={title:"Components/Data Display/Data Grid/Internals/DataTableActionBar",id:"design-system-data-table-datatableactionbar",component:D,subcomponents:{DataTableActionBarAction:t},tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-floating-actions.tsx`. Its source is `src/design-system/components/data-table/components/table-floating-actions.tsx`; the usage notes below describe the original. Floating bulk-actions toolbar: a framer-motion animated role=toolbar portalled to `container` (or document.body) and fixed at the bottom centre, visible while the table has a selection or when forced with `visible`; a global Escape clears the selection. `DataTableActionBarAction` is its compact secondary Button with an optional tooltip and an isPending spinner. Used by 1 file, src/components/proxy-reusables/table/components/table-floating-actions-content.tsx (TableSelectionBar), which TableCore mounts for every table with checkboxes. Source: src/components/proxy-reusables/table/components/table-floating-actions.tsx."}}},argTypes:{visible:{control:"boolean"},className:{control:"text"},container:{control:!1},children:{control:!1}},render:o=>e.jsx(i,{...o})},c={args:{className:"pf-story-data-grid-table-floating-actions-action-bar"},render:o=>e.jsxs(i,{...o,selectedIds:["prod-1","prod-3"],children:[e.jsx(x,{}),e.jsx("div",{className:"pf-story-data-grid-table-floating-actions-action-separator"}),e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(t,{size:"icon",tooltip:s.t("common:buttons.download"),onClick:r(),children:e.jsx(n,{})}),e.jsx(t,{size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})})]})]})},l={args:{},render:o=>e.jsxs(i,{...o,selectedIds:["prod-1","prod-2"],children:[e.jsx(x,{}),e.jsxs(t,{onClick:r(),children:[e.jsx(w,{}),"Duplicate"]})]})},d={args:{visible:!0},render:o=>e.jsx(i,{...o,children:e.jsxs(t,{onClick:r(),children:[e.jsx(n,{}),"Export all"]})})},p={args:{},render:o=>e.jsx(i,{...o,children:e.jsx(x,{})})},m={args:{visible:!1},render:o=>e.jsx(i,{...o,selectedIds:["prod-1"],children:e.jsx(x,{})})},f={size:{control:"select",options:["sm","default","lg","icon"]},tooltip:{control:"text"},isPending:{control:"boolean"},disabled:{control:"boolean"}},b={args:{size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})},argTypes:f,render:o=>e.jsx(t,{...o})},g={args:{onClick:r(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{}),"Export"]})},argTypes:f,render:o=>e.jsx(t,{...o})},u={args:{isPending:!0,tooltip:s.t("common:buttons.download"),onClick:r(),children:e.jsxs(e.Fragment,{children:[e.jsx(n,{}),"Export"]})},argTypes:f,render:o=>e.jsx(t,{...o})},h={args:{disabled:!0,size:"icon",tooltip:s.t("common:buttons.delete"),onClick:r(),children:e.jsx(y,{})},argTypes:f,render:o=>e.jsx(t,{...o})},A={args:{onClick:r()},argTypes:f,render:o=>e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsxs(t,{...o,size:"sm",children:[e.jsx(n,{}),"sm"]}),e.jsxs(t,{...o,size:"default",children:[e.jsx(n,{}),"default"]}),e.jsxs(t,{...o,size:"lg",children:[e.jsx(n,{}),"lg"]}),e.jsx(t,{...o,size:"icon",tooltip:"icon",children:e.jsx(n,{})})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    className: "pf-story-data-grid-table-floating-actions-action-bar"
  },
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1", "prod-3"]}>
      <SelectedCountChip />
      <div className="pf-story-data-grid-table-floating-actions-action-separator" />
      <div className="pf-story-toolbar">
        <DataTableActionBarAction size="icon" tooltip={i18n.t("common:buttons.download")} onClick={fn()}>
          <Download />
        </DataTableActionBarAction>
        <DataTableActionBarAction size="icon" tooltip={i18n.t("common:buttons.delete")} onClick={fn()}>
          <Trash2 />
        </DataTableActionBarAction>
      </div>
    </ActionBarHarness>
}`,...c.parameters?.docs?.source},description:{story:"What TableSelectionBar renders: the count chip, a divider and Download / Trash icon actions.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1", "prod-2"]}>
      <SelectedCountChip />
      <DataTableActionBarAction onClick={fn()}>
        <Copy />
        Duplicate
      </DataTableActionBarAction>
    </ActionBarHarness>
}`,...l.parameters?.docs?.source},description:{story:"Auto visibility: shown because two rows are selected.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    visible: true
  },
  render: args => <ActionBarHarness {...args}>
      <DataTableActionBarAction onClick={fn()}>
        <Download />
        Export all
      </DataTableActionBarAction>
    </ActionBarHarness>
}`,...d.parameters?.docs?.source},description:{story:"`visible` forced on without any selection.",...d.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => <ActionBarHarness {...args}>
      <SelectedCountChip />
    </ActionBarHarness>
}`,...p.parameters?.docs?.source},description:{story:"Nothing selected and `visible` not forced: the portal renders nothing.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    visible: false
  },
  render: args => <ActionBarHarness {...args} selectedIds={["prod-1"]}>
      <SelectedCountChip />
    </ActionBarHarness>
}`,...m.parameters?.docs?.source},description:{story:"`visible={false}` hides the bar even with a selection.",...m.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: "icon",
    tooltip: i18n.t("common:buttons.delete"),
    onClick: fn(),
    children: <Trash2 />
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...b.parameters?.docs?.source},description:{story:"The icon action TableSelectionBar uses, with its tooltip.",...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: fn(),
    children: <>
        <Download />
        Export
      </>
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...g.parameters?.docs?.source},description:{story:"Default `sm` size with an icon and a label.",...g.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true,
    tooltip: i18n.t("common:buttons.download"),
    onClick: fn(),
    children: <>
        <Download />
        Export
      </>
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...u.parameters?.docs?.source},description:{story:"`isPending` swaps the content for a spinning Loader and disables the button.",...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    size: "icon",
    tooltip: i18n.t("common:buttons.delete"),
    onClick: fn(),
    children: <Trash2 />
  },
  argTypes: actionArgTypes,
  render: args => <DataTableActionBarAction {...args} />
}`,...h.parameters?.docs?.source},description:{story:"Disabled action.",...h.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: fn()
  },
  argTypes: actionArgTypes,
  render: args => <div className="pf-story-toolbar">
      <DataTableActionBarAction {...args} size="sm">
        <Download />
        sm
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="default">
        <Download />
        default
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="lg">
        <Download />
        lg
      </DataTableActionBarAction>
      <DataTableActionBarAction {...args} size="icon" tooltip="icon">
        <Download />
      </DataTableActionBarAction>
    </div>
}`,...A.parameters?.docs?.source},description:{story:"Every size is forced to 28px height (h-7 / size-7).",...A.parameters?.docs?.description}}};const eo=["AsSelectionBar","VisibleWithSelection","ForcedVisible","HiddenWithoutSelection","ForcedHidden","ActionIconWithTooltip","ActionWithLabel","ActionPending","ActionDisabled","ActionSizes"];export{h as ActionDisabled,b as ActionIconWithTooltip,u as ActionPending,A as ActionSizes,g as ActionWithLabel,c as AsSelectionBar,m as ForcedHidden,d as ForcedVisible,p as HiddenWithoutSelection,l as VisibleWithSelection,eo as __namedExportsOrder,$e as default};
