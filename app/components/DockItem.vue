<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
	<TooltipRoot>
		<div class="dock__item">
			<TooltipTrigger as-child>
				<slot />
			</TooltipTrigger>
			<TooltipPortal>
				<TooltipContent class="tooltip" side="top" :side-offset="8">
					{{ label }}
				</TooltipContent>
			</TooltipPortal>
		</div>
	</TooltipRoot>
</template>
